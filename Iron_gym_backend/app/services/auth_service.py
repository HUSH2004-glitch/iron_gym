from sqlalchemy.orm import Session
from app.models import User, UserSettings
from app.schemas import UserCreate, UserLogin
from app.core.security import get_password_hash, verify_password, create_access_token
from app.core.exceptions import InvalidCredentialsException, EmailAlreadyExistsException, ValidationException

def authenticate_user(db: Session, login_data: UserLogin):
    user = db.query(User).filter(User.email == login_data.email).first()
    if not user:
        raise InvalidCredentialsException()
    if not verify_password(login_data.password, user.password_hash):
        raise InvalidCredentialsException()
    
    access_token = create_access_token(subject=user.id)
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "expires_in": 3600,
        "user": user
    }

def register_user(db: Session, user_data: UserCreate):
    existing_user = db.query(User).filter(User.email == user_data.email).first()
    if existing_user:
        raise EmailAlreadyExistsException()
    
    # Password validation (simple check here, can be extended)
    if len(user_data.password) < 8 or not any(char.isdigit() for char in user_data.password):
        raise ValidationException("Password does not meet security requirements")

    hashed_password = get_password_hash(user_data.password)
    new_user = User(
        name=user_data.name,
        email=user_data.email,
        password_hash=hashed_password,
        role="member"
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    # create default settings
    default_settings = UserSettings(user_id=new_user.id)
    db.add(default_settings)
    db.commit()

    return new_user

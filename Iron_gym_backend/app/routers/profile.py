from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.dependencies import get_db, get_current_user
from app.schemas import ProfileResponse, ProfileUpdate, SuccessResponse
from app.models import User
from app.core.exceptions import EmailAlreadyExistsException

router = APIRouter()

@router.get("", response_model=SuccessResponse[ProfileResponse])
def get_profile(current_user: User = Depends(get_current_user)):
    return SuccessResponse(data=current_user)

@router.put("", response_model=SuccessResponse[ProfileResponse])
def update_profile(profile_data: ProfileUpdate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    existing = db.query(User).filter(User.email == profile_data.email, User.id != current_user.id).first()
    if existing:
        raise EmailAlreadyExistsException()
        
    current_user.name = profile_data.name
    current_user.email = profile_data.email
    if profile_data.bio is not None:
        current_user.bio = profile_data.bio
        
    db.commit()
    db.refresh(current_user)
    
    return SuccessResponse(data=current_user)

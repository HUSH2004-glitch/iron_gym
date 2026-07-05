from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.dependencies import get_db, get_current_user
from app.schemas import NotificationSettings, ThemeSettings, PasswordUpdate, SuccessResponse
from app.models import User, UserSettings
from app.core.exceptions import IncorrectPasswordException, SameAsOldPasswordException, ValidationException
from app.core.security import verify_password, get_password_hash

router = APIRouter()

@router.put("/notifications", response_model=SuccessResponse[NotificationSettings])
def update_notifications(settings_data: NotificationSettings, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    settings = current_user.settings
    if not settings:
        settings = UserSettings(user_id=current_user.id)
        db.add(settings)
        
    settings.email_notifications = settings_data.email_notifications
    settings.push_notifications = settings_data.push_notifications
    db.commit()
    
    return SuccessResponse(data={
        "email_notifications": settings.email_notifications,
        "push_notifications": settings.push_notifications
    })

@router.put("/theme", response_model=SuccessResponse[ThemeSettings])
def update_theme(settings_data: ThemeSettings, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    if settings_data.theme not in ["light", "dark", "system"]:
        raise ValidationException("Invalid theme value")
        
    settings = current_user.settings
    if not settings:
        settings = UserSettings(user_id=current_user.id)
        db.add(settings)
        
    settings.theme = settings_data.theme
    db.commit()
    
    return SuccessResponse(data={"theme": settings.theme})

@router.put("/password", response_model=SuccessResponse[dict])
def update_password(password_data: PasswordUpdate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    if not verify_password(password_data.current_password, current_user.password_hash):
        raise IncorrectPasswordException()
        
    if password_data.new_password != password_data.confirm_password:
        raise ValidationException("New password and confirm password do not match")
        
    if password_data.current_password == password_data.new_password:
        raise SameAsOldPasswordException()
        
    current_user.password_hash = get_password_hash(password_data.new_password)
    db.commit()
    
    return SuccessResponse(data={"message": "Password updated successfully"})

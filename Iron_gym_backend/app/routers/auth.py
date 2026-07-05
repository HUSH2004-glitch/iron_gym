from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.dependencies import get_db, get_current_user
from app.schemas import UserCreate, UserLogin, TokenData, UserResponse, SuccessResponse
from app.services import authenticate_user, register_user

router = APIRouter()

@router.post("/login", response_model=SuccessResponse[TokenData])
def login(user_data: UserLogin, db: Session = Depends(get_db)):
    result = authenticate_user(db, user_data)
    return SuccessResponse(data=result)

@router.post("/register", response_model=SuccessResponse[UserResponse], status_code=status.HTTP_201_CREATED)
def register(user_data: UserCreate, db: Session = Depends(get_db)):
    user = register_user(db, user_data)
    return SuccessResponse(data=user)

@router.post("/logout", response_model=SuccessResponse[dict])
def logout(current_user = Depends(get_current_user)):
    # Since we are using stateless JWT, we just return success.
    # In a real app, you might blacklist the token here.
    return SuccessResponse(data={"message": "Logged out successfully"})

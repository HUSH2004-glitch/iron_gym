from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from typing import Optional
from app.database import SessionLocal
from app.dependencies import get_db, get_current_user
from app.schemas import MemberCreate, MemberUpdate, MemberListResponse, MemberDetailResponse, SuccessResponse, PaginatedResponse, PaginatedData
from app.services import get_members, create_member, get_member, update_member, delete_member

router = APIRouter()

@router.get("", response_model=PaginatedResponse[MemberListResponse])
def get_all_members(
    search: str = "",
    status: str = "",
    plan: str = "",
    page: int = 1,
    page_size: int = 10,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    result = get_members(db, current_user, search, status, plan, page, page_size)
    return PaginatedResponse(data=PaginatedData(**result))

@router.post("", response_model=SuccessResponse[MemberListResponse], status_code=status.HTTP_201_CREATED)
def add_member(member_data: MemberCreate, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    result = create_member(db, member_data, current_user)
    return SuccessResponse(data=result)

@router.get("/{id}", response_model=SuccessResponse[MemberDetailResponse])
def get_member_detail(id: int, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    result = get_member(db, id)
    return SuccessResponse(data=result)

@router.put("/{id}", response_model=SuccessResponse[MemberListResponse])
def update_member_detail(id: int, member_data: MemberUpdate, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    result = update_member(db, id, member_data, current_user)
    return SuccessResponse(data=result)

@router.delete("/{id}", response_model=SuccessResponse[dict])
def remove_member(id: int, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    result = delete_member(db, id, current_user)
    return SuccessResponse(data=result)

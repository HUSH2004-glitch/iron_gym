from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import date, datetime

class MemberBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=50)
    email: EmailStr
    phone: str = Field(..., min_length=10, max_length=20)
    plan_id: int
    status: str = "Active"

class MemberCreate(MemberBase):
    joined_date: date

class MemberUpdate(MemberBase):
    pass

class MemberListResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    plan: str
    status: str
    joined: str # YYYY-MM-DD

    class Config:
        from_attributes = True

class MemberDetailResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    phone: str
    plan: str
    status: str
    joined: str # YYYY-MM-DD
    last_visit: Optional[str] = None
    attendance_count: int

    class Config:
        from_attributes = True

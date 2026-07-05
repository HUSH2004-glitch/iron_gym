from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from typing import List
from app.dependencies import get_db, get_current_user
from app.schemas import PlanCreate, PlanUpdate, PlanResponse, SuccessResponse
from app.services import get_membership_plans, create_membership_plan, update_membership_plan

router = APIRouter()

@router.get("", response_model=SuccessResponse[List[PlanResponse]])
def get_plans(db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    plans = get_membership_plans(db)
    return SuccessResponse(data=plans)

@router.post("", response_model=SuccessResponse[PlanResponse], status_code=status.HTTP_201_CREATED)
def add_plan(plan_data: PlanCreate, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    plan = create_membership_plan(db, plan_data, current_user)
    return SuccessResponse(data=plan)

@router.put("/{id}", response_model=SuccessResponse[PlanResponse])
def update_plan(id: int, plan_data: PlanUpdate, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    plan = update_membership_plan(db, id, plan_data, current_user)
    return SuccessResponse(data=plan)

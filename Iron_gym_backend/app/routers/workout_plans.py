from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from typing import List
from app.dependencies import get_db, get_current_user
from app.schemas import WorkoutPlanCreate, WorkoutPlanUpdate, WorkoutPlanListResponse, WorkoutPlanDetailResponse, SuccessResponse
from app.services import get_workout_plans, create_workout_plan, get_workout_plan, update_workout_plan

router = APIRouter()

@router.get("", response_model=SuccessResponse[List[WorkoutPlanListResponse]])
def get_all_workout_plans(db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    plans = get_workout_plans(db)
    return SuccessResponse(data=plans)

@router.post("", response_model=SuccessResponse[WorkoutPlanListResponse], status_code=status.HTTP_201_CREATED)
def add_workout_plan(plan_data: WorkoutPlanCreate, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    plan = create_workout_plan(db, plan_data, current_user)
    return SuccessResponse(data=plan)

@router.get("/{id}", response_model=SuccessResponse[WorkoutPlanDetailResponse])
def get_single_workout_plan(id: int, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    plan = get_workout_plan(db, id)
    return SuccessResponse(data=plan)

@router.put("/{id}", response_model=SuccessResponse[WorkoutPlanListResponse])
def update_single_workout_plan(id: int, plan_data: WorkoutPlanUpdate, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    plan = update_workout_plan(db, id, plan_data, current_user)
    return SuccessResponse(data=plan)

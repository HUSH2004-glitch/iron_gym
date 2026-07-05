from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.dependencies import get_db, get_current_user
from app.schemas import SuccessResponse
from app.services import get_dashboard_summary, get_dashboard_chart_data

router = APIRouter()

@router.get("/summary", response_model=SuccessResponse[dict])
def get_summary(db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    data = get_dashboard_summary(db)
    return SuccessResponse(data=data)

@router.get("/chart-data", response_model=SuccessResponse[list])
def get_chart_data(range: str = "7m", db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    data = get_dashboard_chart_data(db, range)
    return SuccessResponse(data=data)

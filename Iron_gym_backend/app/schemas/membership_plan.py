from pydantic import BaseModel, Field
from typing import List, Optional

class PlanBase(BaseModel):
    name: str = Field(..., min_length=3, max_length=30)
    price: float = Field(..., gt=0)
    billing_cycle: str # month, quarter, year
    is_popular: bool = False

class PlanCreate(PlanBase):
    features: List[str]

class PlanUpdate(PlanCreate):
    pass

class PlanResponse(PlanBase):
    id: int
    features: List[str]

    class Config:
        from_attributes = True

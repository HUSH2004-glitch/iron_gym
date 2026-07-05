from pydantic import BaseModel, Field
from typing import List, Optional

class WorkoutExerciseBase(BaseModel):
    day: str
    exercise_name: str
    sets: int = Field(..., gt=0)
    reps: int = Field(..., gt=0)

class WorkoutPlanBase(BaseModel):
    name: str = Field(..., min_length=3, max_length=60)
    duration: str
    level: str # Beginner, Intermediate, Advanced, All Levels
    target: str = Field(..., min_length=3, max_length=40)

class WorkoutPlanCreate(WorkoutPlanBase):
    pass # In the API contract, POST doesn't take exercises

class WorkoutPlanUpdate(WorkoutPlanBase):
    pass

class WorkoutPlanListResponse(WorkoutPlanBase):
    id: int

    class Config:
        from_attributes = True

class WorkoutPlanDetailResponse(WorkoutPlanBase):
    id: int
    exercises: List[WorkoutExerciseBase] = []

    class Config:
        from_attributes = True

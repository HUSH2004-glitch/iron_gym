from fastapi import APIRouter
from .auth import router as auth_router
from .dashboard import router as dashboard_router
from .members import router as members_router
from .membership_plans import router as plans_router
from .workout_plans import router as workout_router
from .profile import router as profile_router
from .settings import router as settings_router

api_router = APIRouter()
api_router.include_router(auth_router, prefix="/auth", tags=["Auth"])
api_router.include_router(dashboard_router, prefix="/dashboard", tags=["Dashboard"])
api_router.include_router(members_router, prefix="/members", tags=["Members"])
api_router.include_router(plans_router, prefix="/membership-plans", tags=["Membership Plans"])
api_router.include_router(workout_router, prefix="/workout-plans", tags=["Workout Plans"])
api_router.include_router(profile_router, prefix="/profile", tags=["Profile"])
api_router.include_router(settings_router, prefix="/settings", tags=["Settings"])

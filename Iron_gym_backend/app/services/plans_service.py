from sqlalchemy.orm import Session
from app.models import MembershipPlan, PlanFeature, WorkoutPlan, WorkoutExercise, User
from app.schemas import PlanCreate, PlanUpdate, WorkoutPlanCreate, WorkoutPlanUpdate
from app.core.exceptions import NotFoundException, ForbiddenException, ValidationException

def get_membership_plans(db: Session):
    plans = db.query(MembershipPlan).all()
    result = []
    for plan in plans:
        features = [f.name for f in plan.features]
        result.append({
            "id": plan.id,
            "name": plan.name,
            "price": plan.price,
            "billing_cycle": plan.billing_cycle,
            "is_popular": plan.is_popular,
            "features": features
        })
    return result

def create_membership_plan(db: Session, plan_data: PlanCreate, current_user: User):
    if current_user.role != "admin":
        raise ForbiddenException()
    
    existing = db.query(MembershipPlan).filter(MembershipPlan.name == plan_data.name).first()
    if existing:
        raise ValidationException("A plan with this name already exists")
    
    new_plan = MembershipPlan(
        name=plan_data.name,
        price=plan_data.price,
        billing_cycle=plan_data.billing_cycle,
        is_popular=plan_data.is_popular
    )
    db.add(new_plan)
    db.commit()
    db.refresh(new_plan)
    
    for feature_name in plan_data.features:
        feature = PlanFeature(plan_id=new_plan.id, name=feature_name)
        db.add(feature)
    db.commit()
    
    return {
        "id": new_plan.id,
        "name": new_plan.name,
        "price": new_plan.price,
        "billing_cycle": new_plan.billing_cycle,
        "is_popular": new_plan.is_popular
    }

def update_membership_plan(db: Session, plan_id: int, plan_data: PlanUpdate, current_user: User):
    if current_user.role != "admin":
        raise ForbiddenException()
    
    plan = db.query(MembershipPlan).filter(MembershipPlan.id == plan_id).first()
    if not plan:
        raise NotFoundException("No plan found with this ID")
    
    existing = db.query(MembershipPlan).filter(MembershipPlan.name == plan_data.name, MembershipPlan.id != plan_id).first()
    if existing:
        raise ValidationException("A plan with this name already exists")
    
    plan.name = plan_data.name
    plan.price = plan_data.price
    plan.billing_cycle = plan_data.billing_cycle
    plan.is_popular = plan_data.is_popular
    
    # Delete old features and add new ones
    db.query(PlanFeature).filter(PlanFeature.plan_id == plan_id).delete()
    for feature_name in plan_data.features:
        feature = PlanFeature(plan_id=plan_id, name=feature_name)
        db.add(feature)
        
    db.commit()
    return {
        "id": plan.id,
        "name": plan.name,
        "price": plan.price,
        "billing_cycle": plan.billing_cycle,
        "is_popular": plan.is_popular
    }

def get_workout_plans(db: Session):
    return db.query(WorkoutPlan).all()

def create_workout_plan(db: Session, plan_data: WorkoutPlanCreate, current_user: User):
    if current_user.role not in ["admin", "trainer"]:
        raise ForbiddenException()
    
    if plan_data.level not in ["Beginner", "Intermediate", "Advanced", "All Levels"]:
        raise ValidationException("Level must be one of: Beginner, Intermediate, Advanced, All Levels")
    
    new_plan = WorkoutPlan(
        name=plan_data.name,
        duration=plan_data.duration,
        level=plan_data.level,
        target=plan_data.target
    )
    db.add(new_plan)
    db.commit()
    db.refresh(new_plan)
    return new_plan

def get_workout_plan(db: Session, plan_id: int):
    plan = db.query(WorkoutPlan).filter(WorkoutPlan.id == plan_id).first()
    if not plan:
        raise NotFoundException("No workout program found with this ID")
    
    exercises = []
    for ex in plan.exercises:
        exercises.append({
            "day": ex.day,
            "exercise_name": ex.exercise_name,
            "sets": ex.sets,
            "reps": ex.reps
        })
        
    return {
        "id": plan.id,
        "name": plan.name,
        "duration": plan.duration,
        "level": plan.level,
        "target": plan.target,
        "exercises": exercises
    }

def update_workout_plan(db: Session, plan_id: int, plan_data: WorkoutPlanUpdate, current_user: User):
    if current_user.role not in ["admin", "trainer"]:
        raise ForbiddenException()
    
    plan = db.query(WorkoutPlan).filter(WorkoutPlan.id == plan_id).first()
    if not plan:
        raise NotFoundException("No workout program found with this ID")
        
    if plan_data.level not in ["Beginner", "Intermediate", "Advanced", "All Levels"]:
        raise ValidationException("Level must be one of: Beginner, Intermediate, Advanced, All Levels")
        
    plan.name = plan_data.name
    plan.duration = plan_data.duration
    plan.level = plan_data.level
    plan.target = plan_data.target
    
    db.commit()
    db.refresh(plan)
    return plan

from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, Float, Text
from sqlalchemy.orm import relationship
from app.database import Base

__all__ = [
    "Base",
    "User",
    "UserSettings",
    "MembershipPlan",
    "PlanFeature",
    "Member",
    "MemberMembership",
    "WorkoutPlan",
    "WorkoutExercise",
]

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50), nullable=False)
    email = Column(String(100), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    role = Column(String(20), default="member") # admin, trainer, member
    bio = Column(String(250), nullable=True)
    avatar_url = Column(String(255), nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    settings = relationship("UserSettings", back_populates="user", uselist=False, cascade="all, delete-orphan")

class UserSettings(Base):
    __tablename__ = "user_settings"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), unique=True)
    email_notifications = Column(Boolean, default=True)
    push_notifications = Column(Boolean, default=False)
    theme = Column(String(20), default="system") # light, dark, system

    user = relationship("User", back_populates="settings")

class MembershipPlan(Base):
    __tablename__ = "membership_plans"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(30), unique=True, index=True, nullable=False)
    price = Column(Float, nullable=False)
    billing_cycle = Column(String(20), nullable=False) # month, quarter, year
    is_popular = Column(Boolean, default=False)

    features = relationship("PlanFeature", back_populates="plan", cascade="all, delete-orphan")
    memberships = relationship("MemberMembership", back_populates="plan")

class PlanFeature(Base):
    __tablename__ = "plan_features"

    id = Column(Integer, primary_key=True, index=True)
    plan_id = Column(Integer, ForeignKey("membership_plans.id", ondelete="CASCADE"))
    name = Column(String(100), nullable=False)

    plan = relationship("MembershipPlan", back_populates="features")

class Member(Base):
    __tablename__ = "members"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="SET NULL"), nullable=True) # Optional link to users table
    name = Column(String(50), nullable=False)
    email = Column(String(100), unique=True, index=True, nullable=False)
    phone = Column(String(20), nullable=False)
    status = Column(String(20), default="Active") # Active, Inactive
    joined_date = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    last_visit = Column(DateTime, nullable=True)
    attendance_count = Column(Integer, default=0)

    memberships = relationship("MemberMembership", back_populates="member", cascade="all, delete-orphan")

class MemberMembership(Base):
    __tablename__ = "member_memberships"

    id = Column(Integer, primary_key=True, index=True)
    member_id = Column(Integer, ForeignKey("members.id", ondelete="CASCADE"))
    plan_id = Column(Integer, ForeignKey("membership_plans.id", ondelete="CASCADE"))

    member = relationship("Member", back_populates="memberships")
    plan = relationship("MembershipPlan", back_populates="memberships")

class WorkoutPlan(Base):
    __tablename__ = "workout_plans"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(60), nullable=False)
    duration = Column(String(50), nullable=False)
    level = Column(String(20), nullable=False) # Beginner, Intermediate, Advanced, All Levels
    target = Column(String(40), nullable=False)

    exercises = relationship("WorkoutExercise", back_populates="plan", cascade="all, delete-orphan")

class WorkoutExercise(Base):
    __tablename__ = "workout_exercises"

    id = Column(Integer, primary_key=True, index=True)
    plan_id = Column(Integer, ForeignKey("workout_plans.id", ondelete="CASCADE"))
    day = Column(String(20), nullable=False)
    exercise_name = Column(String(100), nullable=False)
    sets = Column(Integer, nullable=False)
    reps = Column(Integer, nullable=False)

    plan = relationship("WorkoutPlan", back_populates="exercises")

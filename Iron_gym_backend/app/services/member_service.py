from sqlalchemy.orm import Session
from sqlalchemy import or_
from app.models import Member, MemberMembership, MembershipPlan, User
from app.schemas import MemberCreate, MemberUpdate
from app.core.exceptions import EmailAlreadyExistsException, NotFoundException, ForbiddenException
import math

def get_members(db: Session, current_user: User, search: str = "", status: str = "", plan: str = "", page: int = 1, page_size: int = 10):
    if current_user.role == "member":
        raise ForbiddenException()

    query = db.query(Member)
    
    if search:
        query = query.filter(or_(Member.name.ilike(f"%{search}%"), Member.email.ilike(f"%{search}%")))
    if status:
        query = query.filter(Member.status.ilike(status))
    
    # We need to join with MembershipPlan to filter by plan name
    if plan:
        query = query.join(MemberMembership).join(MembershipPlan).filter(MembershipPlan.name.ilike(plan))

    total = query.count()
    members = query.offset((page - 1) * page_size).limit(page_size).all()
    
    result = []
    for member in members:
        plan_name = "None"
        if member.memberships:
            plan_name = member.memberships[0].plan.name
        
        result.append({
            "id": member.id,
            "name": member.name,
            "email": member.email,
            "plan": plan_name,
            "status": member.status,
            "joined": member.joined_date.strftime("%Y-%m-%d") if member.joined_date else ""
        })

    return {
        "items": result,
        "total": total,
        "page": page,
        "page_size": page_size
    }

def create_member(db: Session, member_data: MemberCreate, current_user: User):
    if current_user.role != "admin":
        raise ForbiddenException()

    if db.query(Member).filter(Member.email == member_data.email).first():
        raise EmailAlreadyExistsException()

    plan = db.query(MembershipPlan).filter(MembershipPlan.id == member_data.plan_id).first()
    if not plan:
        raise NotFoundException("Selected membership plan does not exist")

    new_member = Member(
        name=member_data.name,
        email=member_data.email,
        phone=member_data.phone,
        joined_date=member_data.joined_date,
        status=member_data.status
    )
    db.add(new_member)
    db.commit()
    db.refresh(new_member)

    member_membership = MemberMembership(
        member_id=new_member.id,
        plan_id=plan.id
    )
    db.add(member_membership)
    db.commit()

    return {
        "id": new_member.id,
        "name": new_member.name,
        "email": new_member.email,
        "plan": plan.name,
        "status": new_member.status,
        "joined": new_member.joined_date.strftime("%Y-%m-%d") if new_member.joined_date else ""
    }

def get_member(db: Session, member_id: int):
    member = db.query(Member).filter(Member.id == member_id).first()
    if not member:
        raise NotFoundException("No member found with this ID")
    
    plan_name = "None"
    if member.memberships:
        plan_name = member.memberships[0].plan.name

    return {
        "id": member.id,
        "name": member.name,
        "email": member.email,
        "phone": member.phone,
        "plan": plan_name,
        "status": member.status,
        "joined": member.joined_date.strftime("%Y-%m-%d") if member.joined_date else "",
        "last_visit": member.last_visit.strftime("%Y-%m-%d") if member.last_visit else None,
        "attendance_count": member.attendance_count
    }

def update_member(db: Session, member_id: int, member_data: MemberUpdate, current_user: User):
    if current_user.role != "admin":
        raise ForbiddenException()

    member = db.query(Member).filter(Member.id == member_id).first()
    if not member:
        raise NotFoundException("No member found with this ID")

    existing_email = db.query(Member).filter(Member.email == member_data.email, Member.id != member_id).first()
    if existing_email:
        raise EmailAlreadyExistsException()
    
    plan = db.query(MembershipPlan).filter(MembershipPlan.id == member_data.plan_id).first()
    if not plan:
        raise NotFoundException("Selected membership plan does not exist")

    member.name = member_data.name
    member.email = member_data.email
    member.phone = member_data.phone
    member.status = member_data.status
    db.commit()

    if member.memberships:
        member.memberships[0].plan_id = plan.id
    else:
        member_membership = MemberMembership(member_id=member.id, plan_id=plan.id)
        db.add(member_membership)
    
    db.commit()

    return {
        "id": member.id,
        "name": member.name,
        "email": member.email,
        "plan": plan.name,
        "status": member.status
    }

def delete_member(db: Session, member_id: int, current_user: User):
    if current_user.role != "admin":
        raise ForbiddenException()

    member = db.query(Member).filter(Member.id == member_id).first()
    if not member:
        raise NotFoundException("No member found with this ID")
    
    db.delete(member)
    db.commit()
    return {"message": "Member deleted successfully"}

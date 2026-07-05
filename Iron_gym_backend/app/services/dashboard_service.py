from sqlalchemy.orm import Session
from sqlalchemy import func, extract
from app.models import Member, MemberMembership, WorkoutPlan, MembershipPlan
from datetime import datetime, timezone, timedelta
from dateutil.relativedelta import relativedelta

def get_dashboard_summary(db: Session):
    total_members = db.query(Member).count()
    active_workouts = db.query(WorkoutPlan).count()
    
    # Calculate Monthly Revenue
    monthly_revenue = 0
    memberships = db.query(MemberMembership).join(MembershipPlan).all()
    for m in memberships:
        # Simplistic assumption: assume price is per month for this demo
        # If billing_cycle is 'year', divide by 12, etc.
        price = m.plan.price
        if m.plan.billing_cycle == 'year':
            price /= 12
        elif m.plan.billing_cycle == 'quarter':
            price /= 3
        monthly_revenue += price
        
    # Calculate new signups this month
    now = datetime.now(timezone.utc)
    first_day_this_month = datetime(now.year, now.month, 1, tzinfo=timezone.utc)
    new_signups = db.query(Member).filter(Member.joined_date >= first_day_this_month).count()
    
    # Static trend data for now (since we don't have historical snapshots setup in the schema)
    return {
        "total_members": total_members,
        "total_members_trend": 12.0,
        "active_workouts": active_workouts,
        "active_workouts_trend": 5.0,
        "monthly_revenue": round(monthly_revenue, 2),
        "monthly_revenue_trend": 18.0,
        "new_signups": new_signups,
        "new_signups_trend": -2.0
    }

def get_dashboard_chart_data(db: Session, range_param: str):
    # Parse range (e.g., '7m')
    months_back = 7
    if range_param and range_param.endswith('m'):
        try:
            months_back = int(range_param[:-1])
        except ValueError:
            pass

    data = []
    now = datetime.now(timezone.utc)
    for i in range(months_back - 1, -1, -1):
        target_month = now - relativedelta(months=i)
        
        # New members in this month
        new_members = db.query(Member).filter(
            extract('year', Member.joined_date) == target_month.year,
            extract('month', Member.joined_date) == target_month.month
        ).count()
        
        # Revenue: Simple approximation, assuming all active members paid their monthly fee
        active_members_count = db.query(Member).filter(
            Member.joined_date <= target_month
        ).count()
        
        # Simplified mock revenue calculation based on active members and avg 40$
        revenue = active_members_count * 40
        
        data.append({
            "month": target_month.strftime("%b"),
            "revenue": revenue,
            "new_members": new_members
        })
        
    return data

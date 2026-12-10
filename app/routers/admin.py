from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import User
from app.routers.auth import get_current_admin, get_db
from app.schemas.auth import AdminUserItem, AdminUsersResponse

router = APIRouter(prefix="/admin", tags=["Admin"])


@router.get("/users", response_model=AdminUsersResponse)
def list_users(
    db: Session = Depends(get_db),
    _admin: User = Depends(get_current_admin),
):
    users = db.scalars(
        select(User).order_by(User.created_at.desc())
    ).all()

    items = [
        AdminUserItem(
            id=user.id,
            name=user.name,
            email=user.email,
            is_admin=user.is_admin,
            login_count=user.login_count,
            created_at=user.created_at,
            last_login_at=user.last_login_at,
        )
        for user in users
    ]

    logged_in = sum(1 for user in users if user.last_login_at is not None)

    return AdminUsersResponse(
        total=len(items),
        logged_in=logged_in,
        never_logged_in=len(items) - logged_in,
        users=items,
    )

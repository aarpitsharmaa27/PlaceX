from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import Company
from app.schemas.company import CompanyResponse


router = APIRouter(
    prefix="/companies",
    tags=["Companies"],
)


def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()


@router.get("/")
def get_companies(
    search: str | None = None,
    page: int = Query(default=1, ge=1),
    limit: int = Query(default=10, ge=1, le=100),
    db: Session = Depends(get_db),
):
    query = db.query(Company)

    # Search companies by name
    if search:
        search_text = f"%{search.strip()}%"

        query = query.filter(
            Company.name.ilike(search_text)
        )

    # Count total matching companies
    total = query.count()

    # Calculate total pages
    pages = (total + limit - 1) // limit

    # Calculate database offset
    offset = (page - 1) * limit

    # Get companies for current page
    companies = (
        query
        .order_by(Company.name)
        .offset(offset)
        .limit(limit)
        .all()
    )

    return {
        "items": companies,
        "total": total,
        "page": page,
        "limit": limit,
        "pages": pages,
    }


@router.get(
    "/{company_id}",
    response_model=CompanyResponse,
)
def get_company(
    company_id: int,
    db: Session = Depends(get_db),
):
    company = (
        db.query(Company)
        .filter(Company.id == company_id)
        .first()
    )

    if company is None:
        raise HTTPException(
            status_code=404,
            detail="Company not found",
        )

    return company
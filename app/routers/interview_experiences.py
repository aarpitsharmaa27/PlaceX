from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import or_, cast, String

from app.database import SessionLocal
from app.models import (
    Company,
    InterviewExperience,
    InterviewRound,
)
from app.schemas.interview_experience import (
    InterviewExperienceResponse,
    InterviewExperienceDetailResponse,
    InterviewRoundResponse,
)


router = APIRouter(
    prefix="/interview-experiences",
    tags=["Interview Experiences"],
)


def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()

import re


def anonymize_experience_text(text: str | None) -> str | None:
    if not text:
        return text

    text = re.sub(
        r"\bIIT\s+[A-Z][A-Za-z]*(?:\s+[A-Z][A-Za-z]*)*",
        "[University hidden]",
        text,
    )

    text = re.sub(
        r"\bI am\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+){1,3}",
        "I am [Name hidden]",
        text,
    )

    text = re.sub(
        r"\bMy name is\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,3}",
        "My name is [Name hidden]",
        text,
        flags=re.IGNORECASE,
    )

    return text
@router.get("/")
def get_interview_experiences(
    company_id: int | None = None,
    search: str | None = None,
    page: int = 1,
    limit: int = 10,
    db: Session = Depends(get_db),
):
    # -----------------------------------------
    # Safety checks
    # -----------------------------------------

    if page < 1:
        page = 1

    if limit < 1:
        limit = 10

    if limit > 50:
        limit = 50

    # -----------------------------------------
    # Base query
    #
    # InterviewExperience + Company
    # -----------------------------------------

    query = (
        db.query(
            InterviewExperience,
            Company.name.label("company_name"),
        )
        .join(
            Company,
            InterviewExperience.company_id == Company.id,
        )
    )

    # -----------------------------------------
    # Company filter
    # -----------------------------------------

    if company_id is not None:
        query = query.filter(
            InterviewExperience.company_id == company_id
        )

    # -----------------------------------------
    # Search filter
    # -----------------------------------------

    if search and search.strip():
        search_text = f"%{search.strip()}%"

        query = query.filter(
            or_(
                InterviewExperience.experience_text.ilike(
                    search_text
                ),
                InterviewExperience.role.ilike(
                    search_text
                ),
                cast(
                    InterviewExperience.year,
                    String,
                ).ilike(search_text),
                InterviewExperience.selection_status.ilike(
                    search_text
                ),
                InterviewExperience.source_type.ilike(
                    search_text
                ),
                Company.name.ilike(search_text),
            )
        )

    # -----------------------------------------
    # Total records
    # -----------------------------------------

    total = query.count()

    # -----------------------------------------
    # Pagination
    # -----------------------------------------

    offset = (page - 1) * limit

    results = (
        query
        .order_by(InterviewExperience.id)
        .offset(offset)
        .limit(limit)
        .all()
    )

    # -----------------------------------------
    # Build response
    # -----------------------------------------

    items = []

    for experience, company_name in results:
        items.append(
            {
                "id": experience.id,
                "company_id": experience.company_id,
                "company_name": company_name,
                "raw_document_id": experience.raw_document_id,
                "role": experience.role,
                "year": experience.year,
                "selection_status": experience.selection_status,
                "experience_text": anonymize_experience_text(
    experience.experience_text
),
                "source_type": experience.source_type,
            }
        )

    # -----------------------------------------
    # Total pages
    # -----------------------------------------

    total_pages = (
        (total + limit - 1) // limit
        if total > 0
        else 0
    )

    return {
        "items": items,
        "page": page,
        "limit": limit,
        "total": total,
        "total_pages": total_pages,
    }


@router.get(
    "/{experience_id}",
    response_model=InterviewExperienceDetailResponse,
)
def get_interview_experience(
    experience_id: int,
    db: Session = Depends(get_db),
):
    # -----------------------------------------
    # Get experience + company name
    # -----------------------------------------

    result = (
        db.query(
            InterviewExperience,
            Company.name.label("company_name"),
        )
        .join(
            Company,
            InterviewExperience.company_id == Company.id,
        )
        .filter(
            InterviewExperience.id == experience_id
        )
        .first()
    )

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="Interview experience not found",
        )

    experience, company_name = result

    # -----------------------------------------
    # Get rounds
    # -----------------------------------------

    rounds = (
        db.query(InterviewRound)
        .filter(
            InterviewRound.experience_id == experience_id
        )
        .order_by(
            InterviewRound.round_number
        )
        .all()
    )

    # -----------------------------------------
    # Return detailed response
    # -----------------------------------------

    return {
        "id": experience.id,
        "company_id": experience.company_id,
        "company_name": company_name,
        "raw_document_id": experience.raw_document_id,
        "role": experience.role,
        "year": experience.year,
        "selection_status": experience.selection_status,
        "experience_text": anonymize_experience_text(
    experience.experience_text
),
        "source_type": experience.source_type,
        "rounds": rounds,
    }


@router.get(
    "/{experience_id}/rounds",
    response_model=list[InterviewRoundResponse],
)
def get_interview_rounds(
    experience_id: int,
    db: Session = Depends(get_db),
):
    # -----------------------------------------
    # Check experience exists
    # -----------------------------------------

    experience = (
        db.query(InterviewExperience)
        .filter(
            InterviewExperience.id == experience_id
        )
        .first()
    )

    if experience is None:
        raise HTTPException(
            status_code=404,
            detail="Interview experience not found",
        )

    # -----------------------------------------
    # Get rounds
    # -----------------------------------------

    rounds = (
        db.query(InterviewRound)
        .filter(
            InterviewRound.experience_id == experience_id
        )
        .order_by(
            InterviewRound.round_number
        )
        .all()
    )

    return rounds
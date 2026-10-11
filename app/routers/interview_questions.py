from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_

from app.database import SessionLocal
from app.models import (
    Company,
    InterviewQuestion,
)
from app.schemas.interview_question import (
    InterviewQuestionResponse,
)


router = APIRouter(
    prefix="/interview-questions",
    tags=["Interview Questions"],
)


def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()


@router.get("/")
def get_interview_questions(
    company_id: int | None = None,
    search: str | None = None,
    page: int = Query(
        default=1,
        ge=1,
    ),
    limit: int = Query(
        default=10,
        ge=1,
        le=100,
    ),
    db: Session = Depends(get_db),
):
    # -----------------------------------------
    # Base query
    #
    # InterviewQuestion + Company
    # -----------------------------------------

    query = (
        db.query(
            InterviewQuestion,
            Company.name.label("company_name"),
        )
        .join(
            Company,
            InterviewQuestion.company_id
            == Company.id,
        )
    )

    # -----------------------------------------
    # Company filter
    # -----------------------------------------

    if company_id is not None:
        query = query.filter(
            InterviewQuestion.company_id
            == company_id
        )

    # -----------------------------------------
    # Search filter
    # -----------------------------------------

    if search and search.strip():
        search_text = f"%{search.strip()}%"

        query = query.filter(
            or_(
                InterviewQuestion.question.ilike(
                    search_text
                ),
                InterviewQuestion.answer.ilike(
                    search_text
                ),
                InterviewQuestion.round.ilike(
                    search_text
                ),
                InterviewQuestion.topic.ilike(
                    search_text
                ),
                Company.name.ilike(
                    search_text
                ),
            )
        )

    # -----------------------------------------
    # Total matching questions
    # -----------------------------------------

    total = query.count()

    # -----------------------------------------
    # Total pages
    # -----------------------------------------

    pages = (
        (total + limit - 1) // limit
        if total > 0
        else 0
    )

    # -----------------------------------------
    # Pagination
    # -----------------------------------------

    offset = (page - 1) * limit

    results = (
        query
        .order_by(
            InterviewQuestion.id
        )
        .offset(offset)
        .limit(limit)
        .all()
    )

    # -----------------------------------------
    # Build response
    # -----------------------------------------

    items = []

    for question, company_name in results:
        items.append(
            {
                "id": question.id,
                "company_id": question.company_id,
                "company_name": company_name,
                "raw_document_id": question.raw_document_id,
                "question": question.question,
                "answer": question.answer,
                "round": question.round,
                "topic": question.topic,
            }
        )

    return {
        "items": items,
        "total": total,
        "page": page,
        "limit": limit,
        "pages": pages,
    }


@router.get(
    "/{question_id}",
    response_model=InterviewQuestionResponse,
)
def get_interview_question(
    question_id: int,
    db: Session = Depends(get_db),
):
    # -----------------------------------------
    # Get question + company name
    # -----------------------------------------

    result = (
        db.query(
            InterviewQuestion,
            Company.name.label("company_name"),
        )
        .join(
            Company,
            InterviewQuestion.company_id
            == Company.id,
        )
        .filter(
            InterviewQuestion.id
            == question_id
        )
        .first()
    )

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="Interview question not found",
        )

    question, company_name = result

    return {
        "id": question.id,
        "company_id": question.company_id,
        "company_name": company_name,
        "raw_document_id": question.raw_document_id,
        "question": question.question,
        "answer": question.answer,
        "round": question.round,
        "topic": question.topic,
    }
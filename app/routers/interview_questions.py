from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import InterviewQuestion
from app.schemas.interview_question import InterviewQuestionResponse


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


@router.get(
    "/",
    response_model=list[InterviewQuestionResponse],
)
def get_interview_questions(
    db: Session = Depends(get_db),
):
    questions = (
        db.query(InterviewQuestion)
        .order_by(InterviewQuestion.id)
        .all()
    )

    return questions


@router.get(
    "/{question_id}",
    response_model=InterviewQuestionResponse,
)
def get_interview_question(
    question_id: int,
    db: Session = Depends(get_db),
):
    question = (
        db.query(InterviewQuestion)
        .filter(InterviewQuestion.id == question_id)
        .first()
    )

    if question is None:
        raise HTTPException(
            status_code=404,
            detail="Interview question not found",
        )

    return question
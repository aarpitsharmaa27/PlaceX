import json

from app.database import SessionLocal
from app.models import InterviewQuestion


INPUT_FILE = "data/interview_questions.jsonl"


def main():
    db = SessionLocal()
    count = 0

    with open(INPUT_FILE, "r", encoding="utf-8") as file:
        for line in file:
            record = json.loads(line)

            question = InterviewQuestion(
                company_id=record["company_id"],
                raw_document_id=record["raw_document_id"],
                question=record["question"],
                answer=record["answer"] or None,
            )

            db.add(question)
            count += 1

    db.commit()
    db.close()

    print(f"Imported {count} interview questions successfully.")


if __name__ == "__main__":
    main()
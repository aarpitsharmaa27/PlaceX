import json
import re

from app.database import SessionLocal
from app.models import RawDocument


QUESTION_PATTERN = re.compile(
    r"^\s*(\d+)\.\s+(.+?)\s*$"
)

OUTPUT_FILE = "data/interview_questions.jsonl"


def extract_questions(text):
    lines = [line.strip() for line in text.splitlines()]

    questions = []

    current_question = None
    answer_lines = []

    for line in lines:

        if not line:
            continue

        match = QUESTION_PATTERN.match(line)

        # New question found
        if match:

            # Save previous question
            if current_question is not None:
                current_question["answer"] = "\n".join(
                    answer_lines
                ).strip()

                questions.append(current_question)

            current_question = {
                "question_number": int(match.group(1)),
                "question": match.group(2),
                "answer": "",
            }

            answer_lines = []

        # Everything after question becomes answer
        elif current_question is not None:
            answer_lines.append(line)

    # Save last question
    if current_question is not None:
        current_question["answer"] = "\n".join(
            answer_lines
        ).strip()

        questions.append(current_question)

    return questions


def main():

    db = SessionLocal()

    documents = (
        db.query(RawDocument)
        .filter(
            RawDocument.document_type == "interview_questions"
        )
        .all()
    )

    total_documents = len(documents)
    total_questions = 0

    with open(
        OUTPUT_FILE,
        "w",
        encoding="utf-8"
    ) as output_file:

        for document in documents:

            extracted_questions = extract_questions(
                document.text
            )

            for item in extracted_questions:

                record = {
                    "raw_document_id": document.id,
                    "company_id": document.company_id,
                    "company": document.company,
                    "file_name": document.file_name,
                    "question_number": item["question_number"],
                    "question": item["question"],
                    "answer": item["answer"],
                }

                output_file.write(
                    json.dumps(
                        record,
                        ensure_ascii=False
                    ) + "\n"
                )

                total_questions += 1

    db.close()

    print()
    print("Interview question extraction completed.")
    print(f"Documents processed: {total_documents}")
    print(f"Questions extracted: {total_questions}")
    print(f"Output: {OUTPUT_FILE}")


if __name__ == "__main__":
    main()
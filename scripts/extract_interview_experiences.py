import json
import re

from app.database import SessionLocal
from app.models import RawDocument


ROUND_PATTERN = re.compile(
    r"^\s*Round\s+(\d+)"
    r"(?:\s*\(([^)]*)\)|\s*[-–:]\s*(.*)|\s*)\s*$",
    re.IGNORECASE
)

OUTPUT_FILE = "data/interview_experiences.jsonl"


def extract_rounds(text):
    lines = [line.strip() for line in text.splitlines()]

    rounds = []
    current_round = None
    content_lines = []

    for line in lines:
        if not line:
            continue

        match = ROUND_PATTERN.match(line)

        if match:
            if current_round is not None:
                current_round["description"] = "\n".join(
                    content_lines
                ).strip()
                rounds.append(current_round)

            round_number = int(match.group(1))
            round_name = (
                match.group(2)
                or match.group(3)
                or f"Round {round_number}"
            ).strip()
            if not round_name:
                round_name = f"Round {round_number}"

            current_round = {
                "round_number": round_number,
                "round_name": round_name,
                "description": "",
            }

            content_lines = []

        elif current_round is not None:
            content_lines.append(line)

    if current_round is not None:
        current_round["description"] = "\n".join(
            content_lines
        ).strip()
        rounds.append(current_round)

    return rounds


def main():
    db = SessionLocal()

    documents = (
        db.query(RawDocument)
        .filter(
            RawDocument.document_type == "interview_experience"
        )
        .all()
    )

    total_documents = len(documents)
    total_rounds = 0

    with open(
        OUTPUT_FILE,
        "w",
        encoding="utf-8"
    ) as output_file:

        for document in documents:
            rounds = extract_rounds(document.text)

            record = {
                "raw_document_id": document.id,
                "company_id": document.company_id,
                "company": document.company,
                "file_name": document.file_name,
                "experience_text": document.text,
                "rounds": rounds,
            }

            output_file.write(
                json.dumps(
                    record,
                    ensure_ascii=False
                ) + "\n"
            )

            total_rounds += len(rounds)

    db.close()

    print(f"Documents processed: {total_documents}")
    print(f"Rounds extracted: {total_rounds}")
    print(f"Output: {OUTPUT_FILE}")


if __name__ == "__main__":
    main()
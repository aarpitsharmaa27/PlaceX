import json
import re

from app.database import SessionLocal
from app.models import RawDocument


OUTPUT_FILE = "data/interview_experiences.jsonl"


ROUND_NUMBER_PATTERN = re.compile(
    r"^\s*Round\s+(\d+)"
    r"(?:\s*\(([^)]*)\)|\s*[-–:]\s*(.*)|\s*)\s*$",
    re.IGNORECASE,
)


KNOWN_ROUND_NAMES = [
    "online coding interview",
    "coding interview",
    "technical interview",
    "technical & coding interview",
    "system design interview",
    "hr interview",
    "hr round",
    "technical round",
    "aptitude test",
    "coding assessment",
    "coding test",
    "online assessment",
    "technical assessment",
    "behavioral",
    "behavioural",
    "group discussion",
    "gd round",
    "machine coding",
]


def clean_line(line):
    return re.sub(r"\s+", " ", line).strip()


def detect_round_heading(line):
    """
    Detect meaningful interview-round headings.

    Returns:
        round_name or None
    """

    cleaned = clean_line(line)

    if not cleaned:
        return None

    # ---------------------------------------------------------
    # Case 1: Explicit "Round 1", "Round 2", etc.
    # ---------------------------------------------------------
    match = ROUND_NUMBER_PATTERN.match(cleaned)

    if match:
        round_number = int(match.group(1))

        round_name = (
            match.group(2)
            or match.group(3)
            or f"Round {round_number}"
        )

        round_name = clean_line(round_name)

        return {
            "round_number": round_number,
            "round_name": round_name,
        }

    # ---------------------------------------------------------
    # Case 2: Known interview headings
    # ---------------------------------------------------------
    lowered = cleaned.lower()

    for known_name in KNOWN_ROUND_NAMES:
        if lowered == known_name:
            return {
                "round_number": None,
                "round_name": cleaned,
            }

    return None


def extract_rounds(text):
    lines = text.splitlines()

    rounds = []

    current_round = None
    content_lines = []

    generated_round_number = 1

    for raw_line in lines:
        line = clean_line(raw_line)

        if not line:
            continue

        detected = detect_round_heading(line)

        if detected:

            # Save previous round
            if current_round is not None:

                current_round["description"] = "\n".join(
                    content_lines
                ).strip()

                rounds.append(current_round)

            round_number = detected["round_number"]

            if round_number is None:
                round_number = generated_round_number

            current_round = {
                "round_number": round_number,
                "round_name": detected["round_name"],
                "description": "",
            }

            generated_round_number = max(
                generated_round_number,
                round_number + 1,
            )

            content_lines = []

        elif current_round is not None:
            content_lines.append(line)

    # Save final round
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
        encoding="utf-8",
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
                    ensure_ascii=False,
                )
                + "\n"
            )

            total_rounds += len(rounds)

    db.close()

    print(
        f"Documents processed: {total_documents}"
    )

    print(
        f"Rounds extracted: {total_rounds}"
    )

    print(
        f"Output: {OUTPUT_FILE}"
    )


if __name__ == "__main__":
    main()
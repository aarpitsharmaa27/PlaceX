"""Idempotent database bootstrap + data seeding for Zorva.

Called on application startup so a fresh Postgres database (e.g. a new
Render/Neon instance) is automatically populated with tables and data.
Everything here is safe to run repeatedly: each table is only seeded when
it is empty.
"""

import json
import re
from pathlib import Path

from sqlalchemy import func, select, text

from app.database import SessionLocal, engine
from app.models import (
    Base,
    Company,
    CompanyAlias,
    InterviewExperience,
    InterviewQuestion,
    InterviewRound,
    RawDocument,
)

DATA_DIR = Path(__file__).resolve().parent.parent / "data"

# The extracted question/experience files were exported from a database whose
# primary keys started at these values. We keep the explicit ids so the seeded
# rows match the JSONL references exactly.
QUESTIONS_ID_START = 3881
EXPERIENCES_ID_START = 605
ROUNDS_ID_START = 660

ADMIN_COLUMNS = [
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS is_admin BOOLEAN NOT NULL DEFAULT false",
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS login_count INTEGER NOT NULL DEFAULT 0",
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT now()",
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS last_login_at TIMESTAMPTZ",
]


def _load_json(file_name: str):
    return json.loads((DATA_DIR / file_name).read_text(encoding="utf-8"))


def _iter_jsonl(file_name: str):
    with open(DATA_DIR / file_name, "r", encoding="utf-8") as handle:
        for line in handle:
            line = line.strip()
            if line:
                yield json.loads(line)


def normalize_company_name(name: str) -> str:
    name = name.strip()
    name = re.sub(r"(?i)[_\s]*content$", "", name)
    name = re.sub(r"\s+", " ", name)
    return name.strip()


def _count(db, model) -> int:
    return db.scalar(select(func.count()).select_from(model)) or 0


def ensure_schema() -> None:
    Base.metadata.create_all(engine)

    if engine.dialect.name != "postgresql":
        return

    with engine.begin() as connection:
        for statement in ADMIN_COLUMNS:
            connection.execute(text(statement))


def _seed_companies(db) -> None:
    seed_file = DATA_DIR / "companies_seed.json"
    if not seed_file.exists():
        raise RuntimeError(
            "data/companies_seed.json is missing; cannot seed companies."
        )

    for record in json.loads(seed_file.read_text(encoding="utf-8")):
        db.add(
            Company(
                id=record["id"],
                name=record["name"],
                website=record.get("website"),
                industry=record.get("industry"),
                description=record.get("description"),
            )
        )
    db.flush()

    enrichment_file = DATA_DIR / "company_enrichment.json"
    if enrichment_file.exists():
        by_name = {company.name: company for company in db.query(Company).all()}
        for record in json.loads(enrichment_file.read_text(encoding="utf-8")):
            company = by_name.get(record.get("name"))
            if company is None:
                continue
            if not company.website and record.get("website"):
                company.website = record["website"]
            if not company.industry and record.get("industry"):
                company.industry = record["industry"]
            if not company.description and record.get("description"):
                company.description = record["description"]

    db.commit()


def _seed_raw_documents(db) -> None:
    norm_to_id = {
        normalize_company_name(company.name): company.id
        for company in db.query(Company).all()
    }

    for index, record in enumerate(_iter_jsonl("raw_documents.jsonl"), start=1):
        db.add(
            RawDocument(
                id=index,
                company=record["company"],
                company_id=norm_to_id.get(
                    normalize_company_name(record["company"])
                ),
                file_name=record["file_name"],
                file_type=record["file_type"],
                source_path=record["source_path"],
                text=record["text"],
            )
        )
    db.flush()

    first_document = {}
    for document in db.query(RawDocument).order_by(RawDocument.id).all():
        first_document.setdefault(
            (document.company, document.file_name), document
        )

    for record in _iter_jsonl("classified_documents.jsonl"):
        document = first_document.get((record["company"], record["file_name"]))
        if document is not None and not document.document_type:
            document.document_type = record["category"]

    db.commit()


def _seed_aliases(db) -> None:
    for (source_name,) in (
        db.query(RawDocument.company)
        .distinct()
        .order_by(RawDocument.company)
        .all()
    ):
        canonical_name = normalize_company_name(source_name)
        cleaned = canonical_name != source_name
        db.add(
            CompanyAlias(
                source_name=source_name,
                canonical_name=canonical_name if cleaned else source_name,
                status="auto_cleaned" if cleaned else "approved",
            )
        )
    db.commit()


def _seed_questions(db) -> None:
    for offset, record in enumerate(_iter_jsonl("interview_questions.jsonl")):
        db.add(
            InterviewQuestion(
                id=QUESTIONS_ID_START + offset,
                company_id=record["company_id"],
                raw_document_id=record["raw_document_id"],
                question=record["question"],
                answer=record.get("answer") or None,
            )
        )
    db.commit()


def _seed_experiences(db) -> None:
    round_id = ROUNDS_ID_START

    for offset, record in enumerate(_iter_jsonl("interview_experiences.jsonl")):
        experience_id = EXPERIENCES_ID_START + offset
        db.add(
            InterviewExperience(
                id=experience_id,
                company_id=record["company_id"],
                raw_document_id=record["raw_document_id"],
                experience_text=record["experience_text"],
                source_type="student_submitted",
            )
        )

        for round_record in record.get("rounds") or []:
            db.add(
                InterviewRound(
                    id=round_id,
                    experience_id=experience_id,
                    round_number=round_record.get("round_number"),
                    round_name=round_record.get("round_name") or "",
                    description=round_record.get("description"),
                )
            )
            round_id += 1

    db.commit()


def _reset_sequences(db) -> None:
    if engine.dialect.name != "postgresql":
        return

    tables = [
        "companies",
        "company_aliases",
        "raw_documents",
        "interview_questions",
        "interview_experiences",
        "interview_rounds",
        "users",
    ]

    for table_name in tables:
        db.execute(
            text(
                "SELECT setval("
                f"pg_get_serial_sequence('{table_name}', 'id'), "
                f"COALESCE((SELECT MAX(id) FROM {table_name}), 1), "
                f"(SELECT MAX(id) FROM {table_name}) IS NOT NULL)"
            )
        )
    db.commit()


def seed_all(db) -> None:
    if _count(db, Company) == 0:
        _seed_companies(db)

    if _count(db, RawDocument) == 0:
        _seed_raw_documents(db)

    if _count(db, CompanyAlias) == 0:
        _seed_aliases(db)

    if _count(db, InterviewQuestion) == 0:
        _seed_questions(db)

    if _count(db, InterviewExperience) == 0:
        _seed_experiences(db)

    _reset_sequences(db)


def initialize_database() -> None:
    ensure_schema()

    db = SessionLocal()
    try:
        seed_all(db)
    finally:
        db.close()


if __name__ == "__main__":
    initialize_database()
    print("Database schema ensured and data seeded (empty tables only).")

import json

from database import SessionLocal
from models import RawDocument


INPUT_FILE = "data/classified_documents.jsonl"


db = SessionLocal()

updated = 0

with open(INPUT_FILE, "r", encoding="utf-8") as file:
    for line in file:
        record = json.loads(line)

        document = (
            db.query(RawDocument)
            .filter(
                RawDocument.company == record["company"],
                RawDocument.file_name == record["file_name"],
            )
            .first()
        )

        if document:
            document.document_type = record["category"]
            updated += 1

db.commit()
db.close()

print(f"Updated {updated} documents successfully.")
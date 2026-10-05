import json

from database import SessionLocal
from models import RawDocument


INPUT_FILE = "data/raw_documents.jsonl"


db = SessionLocal()

count = 0

with open(INPUT_FILE, "r", encoding="utf-8") as file:
    for line in file:
        record = json.loads(line)

        document = RawDocument(
            company=record["company"],
            file_name=record["file_name"],
            file_type=record["file_type"],
            source_path=record["source_path"],
            text=record["text"],
        )

        db.add(document)
        count += 1

db.commit()
db.close()

print(f"Imported {count} documents successfully.")

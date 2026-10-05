import json

INPUT_FILE = "data/raw_documents.jsonl"

with open(INPUT_FILE, encoding="utf-8") as f:
    records = [json.loads(line) for line in f]

for i, record in enumerate(records[:50], start=1):
    preview = record["text"][:350].replace("\n", " ")

    print(f"\n--- {i} ---")
    print(f"Company: {record['company']}")
    print(f"File: {record['file_name']}")
    print(f"Length: {len(record['text'])} chars")
    print(f"Preview: {preview}")

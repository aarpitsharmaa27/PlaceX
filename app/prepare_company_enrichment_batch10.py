
import json
from pathlib import Path


# PlaceX project ke paths
PROJECT_ROOT = Path(__file__).resolve().parent.parent
ENRICHMENT_FILE = PROJECT_ROOT / "data" / "company_enrichment.json"


# Official company websites aur available company information
BATCH_10 = [
    {
        "name": "Survey2Connect Private Limited (Xebo.ai)",
        "website": "https://www.xebo.ai/",
        "industry": "Experience Management and Customer Analytics",
        "description": (
            "Experience management technology company providing customer and "
            "employee feedback collection, surveys, experience analytics, "
            "sentiment analysis, and related business intelligence solutions."
        ),
        "source": "https://www.xebo.ai/blog/how-xebo-is-revolutionizing-experience-management",
        "verified": True,
    },
    {
        "name": "Warner Bros",
        "website": "https://www.wbd.com/",
        "industry": "Media, Entertainment and Streaming",
        "description": (
            "Media and entertainment business associated with film, television, "
            "content production, distribution, and streaming brands. The exact "
            "employing entity for the college placement record should be confirmed."
        ),
        "source": "https://careers.wbd.com/global/en/",
        "verified": True,
    },
    {
        "name": "Watchgaurd Technologies",
        "website": "https://www.watchguard.com/",
        "industry": "Cybersecurity",
        "description": (
            "Cybersecurity technology company providing network, endpoint, "
            "identity, and related security solutions for businesses and "
            "managed service providers."
        ),
        "source": "https://www.watchguard.com/wgrd-about",
        "verified": True,
    },
]


def main():
    if not ENRICHMENT_FILE.exists():
        raise FileNotFoundError(
            f"Enrichment JSON not found: {ENRICHMENT_FILE}"
        )

    with ENRICHMENT_FILE.open("r", encoding="utf-8") as file:
        records = json.load(file)

    if not isinstance(records, list):
        raise ValueError(
            "Expected company_enrichment.json to contain a JSON list. "
            "No changes were made."
        )

    if any(not isinstance(record, dict) for record in records):
        raise ValueError(
            "Unexpected JSON structure: every list item must be an object. "
            "No changes were made."
        )

    added = 0
    filled = 0
    skipped = 0

    for new_record in BATCH_10:
        matches = [
            record
            for record in records
            if record.get("name", "").strip().casefold()
            == new_record["name"].casefold()
        ]

        if len(matches) > 1:
            print(
                f"WARNING: Multiple entries found for {new_record['name']}. "
                "Skipped to avoid changing the wrong record."
            )
            skipped += 1
            continue

        if not matches:
            records.append(new_record.copy())
            print(f"ADDED: {new_record['name']}")
            added += 1
            continue

        existing = matches[0]
        changed_fields = []

        # Existing non-empty values are never overwritten.
        for field in (
            "website",
            "industry",
            "description",
            "source",
        ):
            current_value = existing.get(field)

            if current_value is None or (
                isinstance(current_value, str)
                and not current_value.strip()
            ):
                existing[field] = new_record[field]
                changed_fields.append(field)

        if existing.get("verified") is not True:
            if not existing.get("website") or not existing.get("industry"):
                print(
                    f"WARNING: {new_record['name']} has incomplete existing "
                    "information. Review it before applying."
                )
                skipped += 1
                continue

        if changed_fields:
            print(
                f"FILLED: {new_record['name']} -> "
                + ", ".join(changed_fields)
            )
            filled += len(changed_fields)
        else:
            print(f"UNCHANGED: {new_record['name']}")

    # Validate the complete JSON before saving it.
    serialized = json.dumps(
        records,
        indent=2,
        ensure_ascii=False,
    )
    json.loads(serialized)

    ENRICHMENT_FILE.write_text(
        serialized + "\n",
        encoding="utf-8",
    )

    print("\n========== BATCH 10 PREPARATION ==========")
    print(f"Total enrichment entries: {len(records)}")
    print(f"New entries added: {added}")
    print(f"Existing JSON fields filled: {filled}")
    print(f"Skipped for review: {skipped}")
    print("No database records were changed.")
    print("\nNext: run the preview command before applying updates.")


if __name__ == "__main__":
    main()

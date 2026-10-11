
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ENRICHMENT_FILE = ROOT / "data" / "company_enrichment.json"
REVIEW_FILE = ROOT / "data" / "company_enrichment_review.json"

BATCH = [
    {
        "name": "314e Eorporation",
        "website": "https://www.314e.com/",
        "industry": "Healthcare IT and Software Solutions",
        "description": (
            "Healthcare technology company providing software products "
            "and IT services for hospitals and health systems, including "
            "healthcare interoperability, data analytics, EHR support, "
            "and revenue cycle management solutions."
        ),
        "verified": True,
        "source": "https://www.314e.com/company/about-us/",
    },
    {
        "name": "Cognida Pvt.Ltd",
        "website": "https://main.cognida.ai/",
        "industry": "Artificial Intelligence, Data Analytics and Software Engineering",
        "description": (
            "AI-focused technology consulting and software engineering "
            "company working across artificial intelligence, data and "
            "analytics, machine learning, and digital engineering."
        ),
        "verified": True,
        "source": "https://main.cognida.ai/",
    },
    {
        "name": "Hashira",
        "website": "https://hashira.io/",
        "industry": "Blockchain, Web3 and AI Engineering",
        "description": (
            "Technology company focused on blockchain infrastructure, "
            "Web3 applications, decentralized finance, smart contracts, "
            "and AI-related engineering."
        ),
        "verified": True,
        "source": "https://hashira.io/",
    },
    {
        "name": "KREATIVAN TECHNOLOGIES",
        "website": "https://kreativantech.com/",
        "industry": "IT Services, Web and Mobile Application Development",
        "description": (
            "Digital technology and development agency providing "
            "website development, mobile application development, "
            "UI/UX design, and digital marketing services."
        ),
        "verified": True,
        "source": "https://kreativantech.com/",
    },
    {
        "name": "PPN Solutions Pvt. Ltd",
        "website": "https://ppnsolutions.com/",
        "industry": "Enterprise IT Consulting, CPM and Business Intelligence",
        "description": (
            "Consulting company specializing in corporate performance "
            "management and business intelligence, including planning, "
            "financial consolidation, reporting, and business analysis "
            "solutions."
        ),
        "verified": True,
        "source": "https://ppnsolutions.com/",
    },
]

REVIEW_ADDITIONS = [
    {
        "name": "Deep logic Tech",
        "reason": "Exact legal entity and official company website need confirmation.",
    },
    {
        "name": "Blue Bird India",
        "reason": "Multiple businesses use similar names; confirm the placement employer.",
    },
    {
        "name": "Future First",
        "reason": "Exact organization identity needs confirmation.",
    },
    {
        "name": "Hushh inc",
        "reason": "Confirm the exact company entity before assigning a website and profile.",
    },
    {
        "name": "Robosoft Solution Pvt Ltd",
        "reason": "Could refer to a similarly named software business; confirm the legal entity.",
    },
]


def load_list(path):
    if not path.exists():
        return []

    with path.open("r", encoding="utf-8") as file:
        data = json.load(file)

    if not isinstance(data, list):
        raise ValueError(f"{path} must contain a JSON list.")

    return data


def save_list(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)

    with path.open("w", encoding="utf-8") as file:
        json.dump(data, file, indent=2, ensure_ascii=False)
        file.write("\n")


def main():
    existing = load_list(ENRICHMENT_FILE)
    review = load_list(REVIEW_FILE)

    index = {
        item["name"].strip().casefold(): item
        for item in existing
        if isinstance(item, dict) and item.get("name")
    }

    added = 0
    merged = 0

    for entry in BATCH:
        key = entry["name"].strip().casefold()

        if key not in index:
            existing.append(entry.copy())
            index[key] = existing[-1]
            added += 1
        else:
            current = index[key]

            for field in (
                "website",
                "industry",
                "description",
                "verified",
                "source",
            ):
                if current.get(field) in (None, ""):
                    current[field] = entry[field]
                    merged += 1

    review_index = {
        item.get("name", "").strip().casefold()
        for item in review
        if isinstance(item, dict)
    }

    review_added = 0

    for entry in REVIEW_ADDITIONS:
        key = entry["name"].strip().casefold()

        if key not in review_index:
            review.append(entry)
            review_index.add(key)
            review_added += 1

    save_list(ENRICHMENT_FILE, existing)
    save_list(REVIEW_FILE, review)

    print("Batch 9 preparation complete.")
    print(f"Total enrichment entries: {len(existing)}")
    print(f"New entries added: {added}")
    print(f"Existing JSON fields filled: {merged}")
    print(f"New review items added: {review_added}")
    print(f"Review file total: {len(review)}")
    print("No database records were changed.")
    print("Run the preview command before applying updates.")


if __name__ == "__main__":
    main()

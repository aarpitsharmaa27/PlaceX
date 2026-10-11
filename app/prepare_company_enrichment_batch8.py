
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ENRICHMENT_FILE = ROOT / "data" / "company_enrichment.json"
REVIEW_FILE = ROOT / "data" / "company_enrichment_review.json"

BATCH = [
    {
        "name": "Groz-Beckert Asia Pvt. Ltd",
        "website": "https://www.groz-beckert.com/",
        "industry": "Textile Machinery and Precision Components",
        "description": (
            "Groz-Beckert develops precision tools, needles, and system "
            "components used in textile manufacturing, including knitting, "
            "weaving, sewing, and nonwovens applications."
        ),
        "verified": True,
        "source": "https://www.groz-beckert.com/",
    },
    {
        "name": "Hike Education Pvt. Ltd",
        "website": "https://hikeeducation.com/",
        "industry": "Education Technology and Online Education",
        "description": (
            "Education services platform that helps learners explore "
            "online and distance-learning degree and diploma programmes "
            "offered by partner universities."
        ),
        "verified": True,
        "source": "https://hikeeducation.com/about/",
    },
    {
        "name": "HLS Asia Limited",
        "website": "https://hlsasia.com/",
        "industry": "Oilfield Services and Energy",
        "description": (
            "Oilfield services company providing wireline logging, "
            "perforation, data processing, interpretation, and related "
            "services to exploration and production companies."
        ),
        "verified": True,
        "source": "https://hlsasia.com/",
    },
    {
        "name": "CSG systems",
        "website": "https://www.csgi.com/",
        "industry": "Enterprise Software and Customer Experience Technology",
        "description": (
            "Enterprise software business providing solutions for customer "
            "engagement, billing, payments, and digital customer journeys."
        ),
        "verified": True,
        "source": "https://www.csgi.com/",
    },
    {
        "name": "Joveo Technologies Pvt Ltd",
        "website": "https://www.joveo.com/",
        "industry": "Recruitment Technology and AI",
        "description": (
            "Recruitment technology company using data science and AI to "
            "help employers attract, source, engage, and hire candidates "
            "through recruitment marketing and talent acquisition tools."
        ),
        "verified": True,
        "source": "https://www.joveo.com/about-us/",
    },
    {
        "name": "Think41",
        "website": "https://www.think41.com/",
        "industry": "Generative AI and Enterprise Technology",
        "description": (
            "Technology company focused on full-stack generative AI, "
            "enterprise AI systems, and intelligent software platforms "
            "that help organizations improve workflows and decision-making."
        ),
        "verified": True,
        "source": "https://www.think41.com/about",
    },
    {
        "name": "Priority IDC Private Limited",
        "website": "https://priorityidcprivatelimited.com/",
        "industry": "IT Services and Technology Solutions",
        "description": (
            "Company presenting itself as an IT solutions provider. "
            "Its precise service portfolio should be confirmed from "
            "additional company materials before expanding this description."
        ),
        "verified": True,
        "source": "https://priorityidcprivatelimited.com/",
    },
]

REVIEW_ADDITIONS = [
    {
        "name": "314e Eorporation",
        "reason": "Likely spelling error; confirm exact employer identity.",
    },
    {
        "name": "Capagimini Exceller",
        "reason": "Possible Capgemini match, but the full listing is ambiguous.",
    },
    {
        "name": "Edifecs or Cotivit",
        "reason": "Two possible company names; original placement record needed.",
    },
    {
        "name": "ICONMA Associate Recruiter",
        "reason": "May combine a company name and a job title.",
    },
    {
        "name": "SpringRple",
        "reason": "Exact company identity is not confirmed.",
    },
    {
        "name": "VARANK Tech Pvt Ltd",
        "reason": "Exact company and official website need confirmation.",
    },
    {
        "name": "Vimo",
        "reason": "Multiple businesses may use this name.",
    },
    {
        "name": "Virtulization Tech ltd",
        "reason": "Possible spelling issue; exact entity is unclear.",
    },
    {
        "name": "Accenture Visiting School Program26",
        "reason": "May be a placement-program label rather than an employer name.",
    },
    {
        "name": "A.p .Molar",
        "reason": "Possible A.P. Moller match; confirm exact employer.",
    },
    {
        "name": "Blue Bird India",
        "reason": "Name can refer to businesses in different industries.",
    },
    {
        "name": "Fractal Analytics Inc",
        "reason": "May be an alias of the existing Fractal Analytics record.",
    },
    {
        "name": "Future First",
        "reason": "Multiple organizations use similar names.",
    },
    {
        "name": "Groz Engineering",
        "reason": "Do not assume this is the same company as Groz-Beckert.",
    },
    {
        "name": "Markets and Market Research conctent",
        "reason": "May combine a company name with a content or programme label.",
    },
    {
        "name": "Scaler Cntent",
        "reason": "May be a content/programme label; confirm the employer.",
    },
    {
        "name": "Deep logic Tech",
        "reason": "Exact company identity and official website need confirmation.",
    },
    {
        "name": "Cloud Mentor Software Pvt. Ltd",
        "reason": "A similarly named Cloud Mentor exists, but the legal entity match needs confirmation.",
    },
    {
        "name": "Hushh inc",
        "reason": "Several similarly named entities and brands exist; confirm the placement employer.",
    },
    {
        "name": "One Banc Technologies Pvt. Ltd",
        "reason": "Exact legal entity and official source need confirmation.",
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

    print("Batch 8 preparation complete.")
    print(f"Total enrichment entries: {len(existing)}")
    print(f"New entries added: {added}")
    print(f"Existing JSON fields filled: {merged}")
    print(f"New review items added: {review_added}")
    print(f"Review file total: {len(review)}")
    print("No database records were changed.")
    print("Run the preview command before applying updates.")


if __name__ == "__main__":
    main()

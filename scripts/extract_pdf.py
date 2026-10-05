from pathlib import Path
import pymupdf


DATA_DIR = Path.home() / "Downloads" / "Placements"


def extract_pdf(file_path: Path) -> str:
    document = pymupdf.open(file_path)

    pages = []

    for page in document:
        text = page.get_text("text")

        if text.strip():
            pages.append(text.strip())

    document.close()

    return "\n".join(pages)


def main():
    company_dir = DATA_DIR / "DeltaX content"

    pdf_files = sorted(company_dir.glob("*.pdf"))

    if not pdf_files:
        print("ERROR: No PDF files found.")
        return

    file_path = pdf_files[0]

    print(f"Reading: {file_path.name}")

    text = extract_pdf(file_path)

    print(f"Characters extracted: {len(text)}")

    print("\n--- Extracted Content Preview ---\n")
    print(text[:5000])


if __name__ == "__main__":
    main()
from pathlib import Path
from pptx import Presentation


DATA_DIR = Path.home() / "Downloads" / "Placements"


def extract_pptx(file_path: Path) -> str:
    presentation = Presentation(file_path)

    slides = []

    for slide_number, slide in enumerate(presentation.slides, start=1):
        slide_content = []

        for shape in slide.shapes:
            if hasattr(shape, "text"):
                text = shape.text.strip()

                if text:
                    slide_content.append(text)

        if slide_content:
            slides.append(
                f"[Slide {slide_number}]\n"
                + "\n".join(slide_content)
            )

    return "\n\n".join(slides)


def main():
    company_dir = DATA_DIR / "Maq software"

    pptx_files = sorted(company_dir.glob("*.pptx"))

    if not pptx_files:
        print("ERROR: No PPTX files found.")
        return

    file_path = pptx_files[0]

    print(f"Reading: {file_path.name}")

    presentation = Presentation(file_path)

    print(f"Slides found: {len(presentation.slides)}")

    text = extract_pptx(file_path)

    print(f"Characters extracted: {len(text)}")

    print("\n--- Extracted Content Preview ---\n")
    print(text[:5000])


if __name__ == "__main__":
    main()
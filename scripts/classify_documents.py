
import json
from collections import Counter
from pathlib import Path


INPUT_FILE = Path("data/raw_documents.jsonl")
OUTPUT_FILE = Path("data/classified_documents.jsonl")


def classify_document(file_name):
    name = file_name.lower()

    # ---------------------------------------------------------
    # 1. Interview Experience
    # ---------------------------------------------------------
    if any(keyword in name for keyword in [
        "interview experience",
        "interview expericence",
        "experience",
        "student interview",
        "placement experience",
        "campus placement experience",
    ]):
        return "interview_experience"

    # ---------------------------------------------------------
    # 2. Company Information
    # ---------------------------------------------------------
    if any(keyword in name for keyword in [
        "company overview",
        "about company",
        "about the company",
        "company profile",
        "overview of company",
        "company information",
        "company and process",
    ]):
        return "company_info"

    # ---------------------------------------------------------
    # 3. Job Description
    # ---------------------------------------------------------
    if any(keyword in name for keyword in [
        "job description",
        "jd-",
        " jd",
    ]):
        return "job_description"

    # ---------------------------------------------------------
    # 4. Selection / Recruitment Process
    # ---------------------------------------------------------
    if any(keyword in name for keyword in [
        "interview process",
        "recruitment process",
        "recruitment",
        "selection process",
        "placement process",
        "steps of process",
        "process and guidance",
        "process and experience",
    ]):
        return "selection_process"

    # ---------------------------------------------------------
    # 5. HR / Behavioural / Managerial
    # ---------------------------------------------------------
    if any(keyword in name for keyword in [
        "hr interview",
        "hr questions",
        "hr question",
        "general hr",
        "behavioural",
        "behavioral",
        "managerial interview",
        "managerial questions",
    ]):
        return "hr"

    # ---------------------------------------------------------
    # 6. Group Discussion
    # ---------------------------------------------------------
    if any(keyword in name for keyword in [
        "group discussion",
        "group discussion topics",
        "gd topics",
    ]):
        return "group_discussion"

    # ---------------------------------------------------------
    # 7. Aptitude
    # ---------------------------------------------------------
    if any(keyword in name for keyword in [
        "aptitude",
        "quantitative aptitude",
        "logical aptitude",
        "verbal aptitude",
    ]):
        return "aptitude"

    # ---------------------------------------------------------
    # 8. Assessment / Online Test
    # ---------------------------------------------------------
    if any(keyword in name for keyword in [
        "assessment round",
        "online assessment",
        "online test",
        "assessment",
        "psychometric",
        "english language test",
        "english test",
    ]):
        return "assessment"

    # ---------------------------------------------------------
    # 9. Coding / DSA / Programming
    # ---------------------------------------------------------
    if any(keyword in name for keyword in [
        "coding",
        "dsa",
        "algorithm",
        "programming",
        "problem solving",
        "puzzles problems",
        "puzzle",
    ]):
        return "coding"

    # ---------------------------------------------------------
    # 10. Technical Interview
    # ---------------------------------------------------------
    if any(keyword in name for keyword in [
        "technical interview",
        "technical questions",
        "technical question",
        "technical round",
        "technical",
        "o o p",
        "oops",
    ]):
        return "technical"

    # ---------------------------------------------------------
    # 11. General Interview Questions
    # ---------------------------------------------------------
    if any(keyword in name for keyword in [
        "interview questions",
        "interview question",
        "questions asked",
        "question asked",
        "previously asked",
        "previous interview questions",
        "round 1 questions",
        "round questions",
        "basic questions",
        "additional questions",
        "general questions",
    ]):
        return "interview_questions"

    # ---------------------------------------------------------
    # 12. Preparation / Guidance
    # ---------------------------------------------------------
    if any(keyword in name for keyword in [
        "preparation",
        "preparedness",
        "interview tips",
        "guidance",
        "journey",
        "how to prepare",
    ]):
        return "preparation"

    # ---------------------------------------------------------
    # 13. Technology Specific
    # ---------------------------------------------------------
    if any(keyword in name for keyword in [
        "java",
        "python",
        "javascript",
        "react",
        "angular",
        "sql",
        "mongodb",
        "node",
        "full stack",
        "html",
        "css",
        "spring",
        "aws",
        "cloud",
        "stack vs heap",
    ]):
        return "technology_specific"

    # ---------------------------------------------------------
    # 14. Domain Specific
    # ---------------------------------------------------------
    if any(keyword in name for keyword in [
        "mechanical engineering",
        "mechanical",
        "android bsp",
        "android software engineer",
        "patent analyst",
        "quality analyst",
        "software developer",
        "sde",
        "associate software engineer",
    ]):
        return "domain_specific"

    # ---------------------------------------------------------
    # 15. Otherwise
    # ---------------------------------------------------------
    return "other"


def main():
    OUTPUT_FILE.parent.mkdir(parents=True, exist_ok=True)

    classified_records = []
    category_counts = Counter()

    with open(INPUT_FILE, "r", encoding="utf-8") as input_file:

        for line in input_file:
            record = json.loads(line)

            category = classify_document(record["file_name"])

            record["category"] = category

            classified_records.append(record)
            category_counts[category] += 1

    with open(OUTPUT_FILE, "w", encoding="utf-8") as output_file:

        for record in classified_records:
            output_file.write(
                json.dumps(record, ensure_ascii=False) + "\n"
            )

    print()
    print("Document classification completed.")
    print(f"Documents classified: {len(classified_records)}")
    print(f"Output: {OUTPUT_FILE}")
    print()
    print("Categories:")

    for category, count in category_counts.most_common():
        print(f"{category}: {count}")


if __name__ == "__main__":
    main()
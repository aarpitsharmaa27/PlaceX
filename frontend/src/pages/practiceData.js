const CORE_BEST_PRACTICES = [
  "Use STAR for behavioural answers: Situation → Task → Action → Result.",
  "Clarify the question first — ask for an example if it feels vague.",
  "Quantify your impact; numbers make answers far more credible.",
  "Research the company's products, values and recent news before the drive.",
  "Think aloud in technical rounds; interviewers value your approach.",
  "Keep answers to 60–90 seconds, then check if they want more detail.",
  "Prepare 2–3 thoughtful questions to ask the interviewer.",
];

function includesAny(text, keys) {
  return keys.some((key) => text.includes(key));
}

function normalizeKey(text) {
  return text.trim().toLowerCase().replace(/[.?!]+$/, "");
}

function getBestPracticeTip(question, company) {
  const source = `${question.question || ""} ${question.topic || ""} ${
    question.round || ""
  }`.toLowerCase();
  const companyName = (company?.name || "").toLowerCase();

  if (
    includesAny(source, [
      "tell me about yourself",
      "introduce yourself",
      "about yourself",
      "self introduction",
    ])
  ) {
    return "Use a 60–90 second structure: Present (who you are) → Past (one strong project or skill with impact) → Future (why this role). Be specific, not a life story.";
  }

  if (
    includesAny(source, ["why do you", "why should we", "why this", "why our"]) ||
    (source.includes("why") &&
      includesAny(source, [companyName, "company", "join", "role"]))
  ) {
    return `Research ${
      company?.name || "the company"
    } first: products, recent news and values. Connect one genuine strength of yours to a real problem they solve.`;
  }

  if (includesAny(source, ["strength", "weakness"])) {
    return "For strengths, pick one relevant skill and prove it with a short example. For weaknesses, choose a real but fixable one and show the concrete steps you are taking to improve.";
  }

  if (includesAny(source, ["project", "built", "implement"])) {
    return "Frame it as Problem → Approach → Tech → Result. Mention your specific contribution, one trade-off you made, and a measurable outcome.";
  }

  if (
    includesAny(source, [
      "challenge",
      "conflict",
      "failure",
      "difficult",
      "pressure",
      "deadline",
      "disagree",
      "mistake",
    ])
  ) {
    return "Use STAR and end on learning. Show ownership of your part, the action you took, and what you would do differently — avoid blaming others.";
  }

  if (
    includesAny(source, [
      "algorithm",
      "coding",
      "code",
      "dsa",
      "array",
      "string",
      "linked list",
      "tree",
      "graph",
      "sort",
      "complexity",
      "dynamic programming",
    ])
  ) {
    return "Restate the problem, discuss edge cases, start with a brute-force idea, then optimise. State time/space complexity and dry-run with a small example before coding.";
  }

  if (
    includesAny(source, [
      "sql",
      "database",
      "dbms",
      "index",
      "join",
      "normalization",
      "normalisation",
      "transaction",
    ])
  ) {
    return "Explain the concept, then give a concrete example. For queries, mention indexes and why they help. For design, discuss normalisation vs. denormalisation trade-offs.";
  }

  if (
    includesAny(source, ["system design", "design a", "scalab", "architecture", "high level"])
  ) {
    return "Clarify requirements and scale first. Then outline components (API, database, cache, queue), discuss trade-offs, bottlenecks and how you would monitor it.";
  }

  if (
    includesAny(source, [
      "operating system",
      "process",
      "thread",
      "deadlock",
      "network",
      "tcp",
      "http",
      "dns",
    ])
  ) {
    return "Define the concept in one line, then go one level deeper with an example. Draw the flow (request → response) so the interviewer can follow your reasoning.";
  }

  if (
    includesAny(source, [
      "team",
      "teamwork",
      "leader",
      "collaborat",
      "handle",
      "situation",
      "behavio",
      "manager",
    ])
  ) {
    return "Pick a real situation and use STAR. Focus on your actions and the outcome, not the team's. Keep it positive and show self-awareness.";
  }

  return "Answer with structure: direct answer → one concrete example → result. Under time pressure, stay calm and think aloud so the interviewer can follow your reasoning.";
}

function getEssentialQuestions(company) {
  const name = company?.name || "this company";
  const industry = company?.industry || "this industry";

  return [
    {
      question: "Tell me about yourself.",
      answer:
        "A strong answer covers: (1) your current background or course, (2) one project or experience that shows relevant skills, and (3) why you are excited about this role. Keep it to about 60–90 seconds and end with the value you bring.",
      tip: "Practise a 60–90 second version out loud. Avoid reciting your resume line by line — choose the most relevant highlights.",
    },
    {
      question: `Why do you want to join ${name}?`,
      answer:
        "Mention something specific about the company (a product, value, or recent work), connect it to a skill or interest you genuinely have, and link it to the role you are applying for.",
      tip: `Spend 10 minutes researching ${name} and ${industry}. Generic answers like "good company" are a red flag — specificity wins.`,
    },
    {
      question: "Walk me through a project you are proud of.",
      answer:
        "Explain the problem you were solving, the approach you chose, the technologies you used, and the measurable result. Highlight your personal contribution and one trade-off or challenge you handled.",
      tip: "Use Problem → Approach → Result. Quantify the impact (users, accuracy, time saved) whenever possible.",
    },
    {
      question:
        "Describe a time you faced a difficult challenge and how you handled it.",
      answer:
        "Use STAR: describe the Situation, your Task, the Action you took, and the Result. End with what you learned and how you would apply it next time.",
      tip: "Choose a real example where you made a difference. Ownership of mistakes reads far better than blaming circumstances.",
    },
    {
      question:
        "What are your greatest strengths and weaknesses?",
      answer:
        "For strengths, name one skill relevant to the role and prove it with a short example. For weaknesses, pick a genuine but fixable area and describe the concrete steps you are taking to improve.",
      tip: "Never use a disguised strength as a weakness. Interviewers want honesty plus a growth mindset.",
    },
    {
      question: "Do you have any questions for us?",
      answer:
        "Ask about the team, the kind of problems you would work on, or how success is measured in the first six months. It shows curiosity and helps you decide if the role fits you.",
      tip: "Prepare 2–3 questions before the interview. Avoid questions whose answers are easily found on the company website.",
    },
  ];
}

export function buildPracticeSet(company, questions, maxCount = 8) {
  const items = [];
  const seen = new Set();

  (questions || []).forEach((question) => {
    const text = (question.question || "").trim();

    if (!text) return;

    const key = normalizeKey(text);
    if (seen.has(key) || items.length >= maxCount - 2) return;

    seen.add(key);
    items.push({
      id: `company-${question.id}`,
      question: text,
      answer: question.answer,
      round: question.round,
      topic: question.topic,
      tip: getBestPracticeTip(question, company),
      source: "company",
    });
  });

  getEssentialQuestions(company).forEach((essential) => {
    if (items.length >= maxCount) return;

    const key = essential.question.trim().toLowerCase();
    if (seen.has(key)) return;

    seen.add(key);
    items.push({
      id: `essential-${items.length}`,
      question: essential.question,
      answer: essential.answer,
      round: null,
      topic: null,
      tip: essential.tip,
      source: "best-practice",
    });
  });

  return items;
}

export { CORE_BEST_PRACTICES };

import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const API_BASE = (import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000").replace(/\/+$/, "");

/*
  Convert raw round description into readable pieces.
*/
function parseRoundDescription(description = "") {
  const lines = description
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const duration = lines.find((line) =>
    /^Duration/i.test(line)
  );

  const interviewDate = lines.find((line) =>
    /^Interview date/i.test(line)
  );

  const codingProblems = lines.find((line) =>
    /^Coding problem/i.test(line)
  );

  const problems = lines.filter((line) =>
    /^\d+\./.test(line)
  );

  return {
    duration,
    interviewDate,
    codingProblems,
    problems,
    lines,
  };
}

function Experiences() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  /*
    If company_id exists:
    /experiences?company_id=5

    Otherwise:
    /experiences
  */
  const companyId = searchParams.get("company_id");

  const [company, setCompany] = useState(null);
  const [companies, setCompanies] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [rounds, setRounds] = useState({});

  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /*
    Load:
    - selected company if company_id exists
    - all companies if general page
    - paginated experiences
    - rounds for current page
  */
  useEffect(() => {
    const loadExperiences = async () => {
      try {
        setLoading(true);
        setError("");

        /*
          COMPANY-SPECIFIC MODE
        */
        if (companyId) {
          const companyResponse = await fetch(
            `${API_BASE}/companies/${companyId}`
          );

          if (!companyResponse.ok) {
            throw new Error("Company not found");
          }

          const companyData =
            await companyResponse.json();

          setCompany(companyData);
        } else {
          /*
            GENERAL EXPERIENCES MODE

            Load companies so that:
            1. We can show company filter
            2. We can show company name on cards
          */
          const firstCompanyParams = new URLSearchParams({
            page: "1",
            limit: "100",
          });

          const companiesResponse = await fetch(
            `${API_BASE}/companies/?${firstCompanyParams}`
          );

          if (!companiesResponse.ok) {
            throw new Error(
              "Failed to fetch companies"
            );
          }

          const companiesData =
            await companiesResponse.json();

          let companyItems = Array.isArray(
            companiesData
          )
            ? companiesData
            : companiesData.items || [];

          const totalCompanyPages = Array.isArray(
            companiesData
          )
            ? 1
            : Number(companiesData.pages || 1);

          for (
            let companyPage = 2;
            companyPage <= totalCompanyPages;
            companyPage += 1
          ) {
            const companyParams = new URLSearchParams({
              page: String(companyPage),
              limit: "100",
            });

            const response = await fetch(
              `${API_BASE}/companies/?${companyParams}`
            );

            if (!response.ok) {
              throw new Error(
                "Failed to fetch companies"
              );
            }

            const data = await response.json();

            const items = Array.isArray(data)
              ? data
              : data.items || [];

            companyItems = companyItems.concat(items);
          }

          setCompanies(companyItems);
          setCompany(null);
        }

        /*
          Build experiences API URL.
        */
        const params = new URLSearchParams();

        if (companyId) {
          params.set("company_id", companyId);
        }

        params.set("page", page);
        params.set("limit", limit);

        if (search.trim()) {
          params.set(
            "search",
            search.trim()
          );
        }

        const experiencesResponse =
          await fetch(
            `${API_BASE}/interview-experiences/?${params.toString()}`
          );

        if (!experiencesResponse.ok) {
          throw new Error(
            "Failed to fetch interview experiences"
          );
        }

        const experiencesData =
          await experiencesResponse.json();

        const experienceItems =
          experiencesData.items || [];

        setExperiences(experienceItems);

        setTotal(
          experiencesData.total || 0
        );

        setTotalPages(
          experiencesData.total_pages || 0
        );

        /*
          Load rounds for current page only.
        */
        const roundResults =
          await Promise.all(
            experienceItems.map(
              async (experience) => {
                try {
                  const response =
                    await fetch(
                      `${API_BASE}/interview-experiences/${experience.id}/rounds`
                    );

                  if (!response.ok) {
                    return {
                      id: experience.id,
                      rounds: [],
                    };
                  }

                  const data =
                    await response.json();

                  return {
                    id: experience.id,
                    rounds: data,
                  };
                } catch (roundError) {
                  console.error(
                    `Failed to load rounds for experience ${experience.id}`,
                    roundError
                  );

                  return {
                    id: experience.id,
                    rounds: [],
                  };
                }
              }
            )
          );

        const roundMap = {};

        roundResults.forEach((item) => {
          roundMap[item.id] =
            item.rounds;
        });

        setRounds(roundMap);
      } catch (err) {
        console.error(err);

        setError(
          err.message ||
            "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    loadExperiences();
  }, [
    companyId,
    page,
    limit,
    search,
  ]);

  /*
    Search changes -> page 1.
  */
  const handleSearchChange = (event) => {
    setSearch(event.target.value);
    setPage(1);
  };

  const clearSearch = () => {
    setSearch("");
    setPage(1);
  };

  /*
    Company filter.
  */
  const handleCompanyChange = (event) => {
    const selectedCompanyId =
      event.target.value;

    if (!selectedCompanyId) {
      navigate("/experiences");
      setPage(1);
      return;
    }

    navigate(
      `/experiences?company_id=${selectedCompanyId}`
    );
  };

  /*
    Pagination.
  */
  const goToPage = (newPage) => {
    if (
      newPage < 1 ||
      newPage > totalPages ||
      newPage === page
    ) {
      return;
    }

    setPage(newPage);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /*
    Compact pagination numbers.
  */
  const getPageNumbers = () => {
    if (totalPages <= 5) {
      return Array.from(
        { length: totalPages },
        (_, index) => index + 1
      );
    }

    if (page <= 3) {
      return [
        1,
        2,
        3,
        4,
        "...",
        totalPages,
      ];
    }

    if (page >= totalPages - 2) {
      return [
        1,
        "...",
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }

    return [
      1,
      "...",
      page - 1,
      page,
      page + 1,
      "...",
      totalPages,
    ];
  };

  /*
    Find company name for general page.
  */
  const getCompanyName = (experience) => {
    return (
      experience.company_name ||
      "Company information unavailable"
    );
  };

  /*
    Loading.
  */
  if (loading) {
    return (
      <div className="experiences-page">
        <div className="experiences-loading">
          <div className="experiences-spinner"></div>

          <h2>
            Loading interview experiences...
          </h2>

          <p>
            Preparing previous placement
            experiences.
          </p>
        </div>
      </div>
    );
  }

  /*
    Error.
  */
  if (error) {
    return (
      <div className="experiences-page">
        <div className="experiences-error">
          <div className="experiences-error-icon">
            !
          </div>

          <h2>
            Unable to load experiences
          </h2>

          <p>{error}</p>

          <button
            onClick={() =>
              navigate("/experiences")
            }
          >
            Back to Experiences
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="experiences-page">

      {/* BACK BUTTON */}

      {companyId && company ? (
        <button
          className="experiences-back-button"
          onClick={() =>
            navigate(
              `/companies/${company.id}`
            )
          }
        >
          ← Back to Company
        </button>
      ) : (
        <button
          className="experiences-back-button"
          onClick={() => navigate("/")}
        >
          ← Back to Home
        </button>
      )}

      {/* HEADER */}

      <section className="experiences-header">

        <span className="section-label">
          PLACE X • INTERVIEW PREPARATION
        </span>

        <h1>
          {company
            ? company.name
            : "Interview Experiences"}

          <span>
            {company
              ? " Experiences."
              : "."}
          </span>
        </h1>

        <p>
          {company
            ? `Learn from previous interview experiences associated with ${company.name}. Use these experiences to understand what candidates encountered during earlier placement drives.`
            : "Learn from previous placement drives, real interview experiences, and candidate insights across companies."}
        </p>

      </section>

      {/* HISTORICAL NOTICE */}

      <div className="experiences-notice">

        <strong>
          Historical placement information:
        </strong>

        <span>
          These are experiences from previous
          placement material. The actual
          process may change in future drives.
        </span>

      </div>

      {/* SUMMARY */}

      <div className="experiences-summary">

        <div className="experience-summary-item">

          <strong>
            {total}
          </strong>

          <span>
            {total === 1
              ? "Experience"
              : "Experiences"}
          </span>

        </div>

        <div className="experience-summary-divider"></div>

        <div className="experience-summary-item company-summary">

          <strong>
            {company
              ? company.name
              : "All Companies"}
          </strong>

          <span>
            {company
              ? "Company"
              : "Companies"}
          </span>

        </div>

      </div>

      {/* SEARCH */}

      <section className="experiences-search-wrapper">

        <div className="experiences-search">

          <span>⌕</span>

          <input
            type="text"
            placeholder="Search experiences, roles..."
            value={search}
            onChange={handleSearchChange}
          />

          {search && (
            <button
              onClick={clearSearch}
              aria-label="Clear search"
            >
              ×
            </button>
          )}

        </div>

      </section>

      {/* COMPANY FILTER */}

      {!companyId && (
        <section className="experience-company-filter-wrapper">

          <div className="experience-company-filter">

            <label htmlFor="experience-company-filter">
              Filter by company
            </label>

            <select
              id="experience-company-filter"
              value=""
              onChange={
                handleCompanyChange
              }
            >
              <option value="">
                All companies
              </option>

              {companies.map(
                (item) => (
                  <option
                    key={item.id}
                    value={item.id}
                  >
                    {item.name}
                  </option>
                )
              )}
            </select>

          </div>

        </section>
      )}

      {/* RESULT BAR */}

      <div className="experiences-result-bar">

        <div>

          <strong>
            {total}
          </strong>{" "}

          {total === 1
            ? "Experience"
            : "Experiences"}

          {search && (
            <span className="experience-search-label">
              {" "}
              matching "{search}"
            </span>
          )}

        </div>

        {search && (
          <button
            onClick={clearSearch}
          >
            Clear Search
          </button>
        )}

      </div>

      {/* EXPERIENCE LIST */}

      {experiences.length === 0 ? (

        <div className="experiences-empty">

          <div className="experiences-empty-icon">
            🔍
          </div>

          <h2>
            No experiences found
          </h2>

          <p>
            {search
              ? "Try searching with a different keyword."
              : company
                ? "No interview experiences are available for this company yet."
                : "No interview experiences are available yet."}
          </p>

          {search && (
            <button
              onClick={clearSearch}
            >
              Clear Search
            </button>
          )}

        </div>

      ) : (

        <div
          className="experiences-list"
          key={`${page}-${search}`}
        >

          {experiences.map(
            (experience, index) => {

              const experienceRounds =
                rounds[experience.id] ||
                [];

              const globalIndex =
                (page - 1) * limit +
                index +
                1;

              return (
                <article
                  className="experience-card"
                  key={experience.id}
                >

                  {/* CARD HEADER */}

                  <div className="experience-card-header">

                    <div>

                      <span className="experience-badge">
                        STUDENT EXPERIENCE
                      </span>

                      {!companyId && (
                        <div className="experience-company-name">
                          {getCompanyName(
                            experience
                          )}
                        </div>
                      )}

                      <h2>
                        Interview Experience #
                        {globalIndex}
                      </h2>

                    </div>

                    <span className="experience-id">
                      #{experience.id}
                    </span>

                  </div>

                  {/* META */}

                  {(experience.role ||
                    experience.year ||
                    experience.selection_status) && (

                    <div className="experience-meta">

                      {experience.role && (
                        <div>
                          <small>
                            Role
                          </small>

                          <strong>
                            {experience.role}
                          </strong>
                        </div>
                      )}

                      {experience.year && (
                        <div>
                          <small>
                            Year
                          </small>

                          <strong>
                            {experience.year}
                          </strong>
                        </div>
                      )}

                      {experience.selection_status && (
                        <div>
                          <small>
                            Selection
                          </small>

                          <strong>
                            {
                              experience.selection_status
                            }
                          </strong>
                        </div>
                      )}

                    </div>
                  )}

                  {/* SOURCE */}

                  <div className="experience-source">

                    <span>📚</span>

                    <div>

                      <small>
                        Source
                      </small>

                      <strong>
                        {experience.source_type ===
                        "student_submitted"
                          ? "Student-submitted experience"
                          : experience.source_type ||
                            "Student-submitted experience"}
                      </strong>

                    </div>

                  </div>

                  {/* ROUNDS */}

                  <div className="experience-rounds">

                    <div className="experience-section-title">

                      <h3>
                        🎯 Interview Rounds
                      </h3>

                      <span>
                        {experienceRounds.length}{" "}
                        {experienceRounds.length === 1
                          ? "Round"
                          : "Rounds"}
                      </span>

                    </div>

                    {experienceRounds.length === 0 ? (

                      <div className="no-rounds">
                        Round-wise information is
                        not separately available
                        for this experience.
                      </div>

                    ) : (

                      <div className="rounds-list">

                        {experienceRounds.map(
                          (round, roundIndex) => {

                            const parsedRound =
                              parseRoundDescription(
                                round.description ||
                                  ""
                              );

                            return (
                              <div
                                className="round-card"
                                key={
                                  round.id ||
                                  `${experience.id}-${roundIndex}`
                                }
                              >

                                {/* ROUND NUMBER */}

                                <div className="round-number">
                                  {round.round_number ||
                                    roundIndex + 1}
                                </div>

                                {/* ROUND CONTENT */}

                                <div className="round-content">

                                  <div className="round-header">

                                    <div>

                                      <span className="round-label">
                                        ROUND{" "}
                                        {round.round_number ||
                                          roundIndex + 1}
                                      </span>

                                      <h4>
                                        {round.round_name ||
                                          `Round ${
                                            roundIndex + 1
                                          }`}
                                      </h4>

                                    </div>

                                  </div>

                                  {/* ROUND META */}

                                  {(parsedRound.duration ||
                                    parsedRound.interviewDate ||
                                    parsedRound.codingProblems) && (

                                    <div className="round-meta-grid">

                                      {parsedRound.duration && (
                                        <div className="round-meta-item">

                                          <span>
                                            ⏱
                                          </span>

                                          <div>

                                            <small>
                                              Duration
                                            </small>

                                            <strong>
                                              {parsedRound.duration.replace(
                                                /^Duration\s*/i,
                                                ""
                                              )}
                                            </strong>

                                          </div>

                                        </div>
                                      )}

                                      {parsedRound.interviewDate && (
                                        <div className="round-meta-item">

                                          <span>
                                            📅
                                          </span>

                                          <div>

                                            <small>
                                              Interview Date
                                            </small>

                                            <strong>
                                              {parsedRound.interviewDate.replace(
                                                /^Interview date\s*/i,
                                                ""
                                              )}
                                            </strong>

                                          </div>

                                        </div>
                                      )}

                                      {parsedRound.codingProblems && (
                                        <div className="round-meta-item">

                                          <span>
                                            💻
                                          </span>

                                          <div>

                                            <small>
                                              Coding Problems
                                            </small>

                                            <strong>
                                              {parsedRound.codingProblems.replace(
                                                /^Coding problem\s*/i,
                                                ""
                                              )}
                                            </strong>

                                          </div>

                                        </div>
                                      )}

                                    </div>
                                  )}

                                  {/* PROBLEMS */}

                                  {parsedRound.problems.length >
                                    0 && (

                                    <div className="round-problems">

                                      <h5>
                                        Questions /
                                        Problems
                                      </h5>

                                      <div className="round-problem-list">

                                        {parsedRound.problems.map(
                                          (
                                            problem,
                                            problemIndex
                                          ) => (

                                            <div
                                              className="round-problem"
                                              key={
                                                problemIndex
                                              }
                                            >
                                              {problem}
                                            </div>

                                          )
                                        )}

                                      </div>

                                    </div>
                                  )}

                                  {/* COMPLETE DETAILS */}

                                  {round.description && (

                                    <details className="round-details">

                                      <summary>
                                        View complete
                                        round details
                                      </summary>

                                      <div className="round-description">

                                        {parsedRound.lines.map(
                                          (
                                            line,
                                            lineIndex
                                          ) => (

                                            <p
                                              key={
                                                lineIndex
                                              }
                                            >
                                              {line}
                                            </p>

                                          )
                                        )}

                                      </div>

                                    </details>
                                  )}

                                  {/* QUESTIONS */}

                                  {round.questions && (

                                    <div className="round-questions">

                                      <strong>
                                        Questions
                                      </strong>

                                      <p>
                                        {
                                          round.questions
                                        }
                                      </p>

                                    </div>
                                  )}

                                </div>

                              </div>
                            );
                          }
                        )}

                      </div>
                    )}

                  </div>

                  {/* FULL EXPERIENCE */}
<div className="experience-content">
  <h3>📝 Interview Experience</h3>

  <div className="experience-text">
    {experience.experience_text ? (
      (() => {
        const text = String(experience.experience_text)
          .replace(/\r\n?/g, "\n")
          .replace(/[ \t]+/g, " ")
          .trim();

        const headingPattern =
          /^(introduction|overview|selection process|myth busters|conclusion|coding round|technical interview|technical round|technical\/codepair round(?:\s+\d+)?|hr round|hr interview|interview experience|interview process|final thoughts|tips|preparation|preparation tips|advice|round\s*(?:\d+|[a-z]+)|online assessment|oa round|aptitude round|project discussion|questions asked|key takeaways|result|verdict|difficulty level|about the interview|interview questions|resources|suggestions)\s*:?\s*$/i;

        const inlineHeadingPattern =
          /^(Introduction|Overview|Selection Process|Myth Busters|Conclusion|Technical Interview|Technical Round|Technical\/CodePair Round(?:\s+\d+)?|Coding Round|HR Round|HR Interview|Preparation(?: Tips)?|Advice|Tips|Questions Asked|Final Thoughts|Key Takeaways|Interview Process|Interview Questions|Project Discussion|Online Assessment|OA Round|Aptitude Round|Result|Verdict|Difficulty Level|Resources|Suggestions)\s*:\s*(.+)$/i;

        const isHeading = (line) => headingPattern.test(line.trim());
        const isBullet = (line) => /^[-•*▪◦‣]\s+/.test(line.trim());
        const isNumbered = (line) => /^\d+[.)]\s+/.test(line.trim());

        const maskIdentity = (value) =>
          value
            .replace(
              /\b(?:IIT|NIT|IIIT)\s+[A-Z][A-Za-z-]*(?:\s+[A-Z][A-Za-z-]*)*/g,
              "[University hidden]"
            )
            .replace(
              /\b(?:at|from|in)\s+[A-Z][a-z]+\s+[A-Z][a-z]+\b/g,
              (match) =>
                /^(at|from|in)\s+(the|my|one|some)\b/i.test(match)
                  ? match
                  : "[Identity hidden]"
            );

        const lines = text
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean);

        const blocks = [];
        let paragraph = [];
        let list = [];
        let listType = null;

        const flushParagraph = () => {
          if (!paragraph.length) return;
          blocks.push({ type: "paragraph", text: paragraph.join(" ") });
          paragraph = [];
        };

        const flushList = () => {
          if (!list.length) return;
          blocks.push({ type: listType, items: [...list] });
          list = [];
          listType = null;
        };

        const addListItem = (line) => {
          const nextType = isNumbered(line) ? "ordered" : "unordered";
          if (listType && listType !== nextType) flushList();
          listType = nextType;
          list.push(line.replace(/^([-•*▪◦‣]|\d+[.)])\s+/, ""));
        };

        lines.forEach((originalLine) => {
          let line = originalLine;

          // Split common section headings embedded in a line.
          const inlineHeading = line.match(inlineHeadingPattern);
          if (inlineHeading) {
            flushParagraph();
            flushList();
            blocks.push({ type: "heading", text: inlineHeading[1] });
            line = inlineHeading[2].trim();
            if (!line) return;
          }

          if (isHeading(line)) {
            flushParagraph();
            flushList();
            blocks.push({ type: "heading", text: line.replace(/:\s*$/, "") });
            return;
          }

          if (isBullet(line) || isNumbered(line)) {
            flushParagraph();
            addListItem(line);
            return;
          }

          flushList();

          // Recognize section labels followed by text without a colon.
          const shortLabel = line.match(
            /^(Introduction|Selection Process|Conclusion|Technical Interview|Technical Round|Coding Round|HR Round|HR Interview|Preparation|Advice|Tips|Questions Asked|Final Thoughts|Key Takeaways)\s*[-–—]\s*(.+)$/i
          );

          if (shortLabel) {
            flushParagraph();
            blocks.push({ type: "heading", text: shortLabel[1] });
            paragraph.push(shortLabel[2]);
            return;
          }

          paragraph.push(line);
        });

        flushParagraph();
        flushList();

        return blocks.map((block, index) => {
          if (block.type === "heading") {
            return (
              <h4 className="experience-section-heading" key={index}>
                {maskIdentity(block.text)}
              </h4>
            );
          }

          if (block.type === "unordered" || block.type === "ordered") {
            const ListTag = block.type === "ordered" ? "ol" : "ul";
            return (
              <ListTag className="experience-formatted-list" key={index}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{maskIdentity(item)}</li>
                ))}
              </ListTag>
            );
          }

          return (
            <p className="experience-formatted-paragraph" key={index}>
              {maskIdentity(block.text)}
            </p>
          );
        });
      })()
    ) : (
      <p>No experience details available.</p>
    )}
  </div>
</div>


{/* FOOTER */}

                  <div className="experience-card-footer">

                    <span>
                      Company:{" "}
                      {company
                        ? company.name
                        : getCompanyName(
                            experience
                          )}
                    </span>

                    {experience.raw_document_id && (
                      <span>
                        Source Document #
                        {
                          experience.raw_document_id
                        }
                      </span>
                    )}

                  </div>

                </article>
              );
            }
          )}

        </div>
      )}

      {/* PAGINATION */}

      {totalPages > 1 && (

        <div className="experiences-pagination">

          <button
            className="pagination-arrow"
            disabled={page === 1}
            onClick={() =>
              goToPage(page - 1)
            }
          >
            ←
            <span>
              Previous
            </span>
          </button>

          <div className="pagination-pages">

            {getPageNumbers().map(
              (pageNumber, index) => {

                if (
                  pageNumber === "..."
                ) {
                  return (
                    <span
                      className="pagination-dots"
                      key={`dots-${index}`}
                    >
                      …
                    </span>
                  );
                }

                return (
                  <button
                    key={pageNumber}
                    className={
                      pageNumber === page
                        ? "pagination-page active"
                        : "pagination-page"
                    }
                    onClick={() =>
                      goToPage(
                        pageNumber
                      )
                    }
                  >
                    {pageNumber}
                  </button>
                );
              }
            )}

          </div>

          <button
            className="pagination-arrow"
            disabled={
              page === totalPages
            }
            onClick={() =>
              goToPage(page + 1)
            }
          >
            <span>
              Next
            </span>
            →
          </button>

        </div>
      )}

      {/* PAGE INFO */}

      {total > 0 && (

        <div className="experiences-page-info">

          Showing{" "}
          <strong>
            {(page - 1) * limit + 1}
          </strong>{" "}
          –{" "}
          <strong>
            {Math.min(
              page * limit,
              total
            )}
          </strong>{" "}
          of{" "}
          <strong>
            {total}
          </strong>{" "}
          experiences

        </div>
      )}

    </div>
  );
}

export default Experiences;
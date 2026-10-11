import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

const API_BASE = (import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000").replace(/\/+$/, "");
const PAGE_SIZE = 10;

function getWebsiteUrl(website) {
  if (!website || !website.trim()) return null;

  const value = website.trim();
  const normalized = /^https?:\/\//i.test(value) ? value : `https://${value}`;

  try {
    const url = new URL(normalized);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.href;
  } catch {
    return null;
  }
}

function Companies() {
  const [allCompanies, setAllCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("All Industries");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadCompanies() {
      try {
        setLoading(true);
        setError("");

        const firstParams = new URLSearchParams({ page: "1", limit: "100" });
        const firstResponse = await fetch(`${API_BASE}/companies/?${firstParams}`);

        if (!firstResponse.ok) {
          throw new Error("Could not fetch companies from the backend.");
        }

        const firstData = await firstResponse.json();
        let combined = firstData.items || [];
        const totalPages = Number(firstData.pages || 1);

        for (let currentPage = 2; currentPage <= totalPages; currentPage++) {
          const params = new URLSearchParams({
            page: String(currentPage),
            limit: "100",
          });

          const response = await fetch(`${API_BASE}/companies/?${params}`);

          if (!response.ok) {
            throw new Error("Could not load all company records.");
          }

          const data = await response.json();
          combined = combined.concat(data.items || []);
        }

        if (!cancelled) {
          setAllCompanies(combined);
          setPage(1);
        }
      } catch (err) {
        if (!cancelled) {
          console.error("Companies loading error:", err);
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadCompanies();
    return () => {
      cancelled = true;
    };
  }, []);

  const industries = useMemo(() => {
    const uniqueIndustries = [
      ...new Set(
        allCompanies
          .map((company) => company.industry?.trim())
          .filter(Boolean)
      ),
    ];
    return uniqueIndustries.sort((a, b) => a.localeCompare(b));
  }, [allCompanies]);

  const filteredCompanies = useMemo(() => {
    const query = activeSearch.toLowerCase();

    return allCompanies.filter((company) => {
      const matchesSearch =
        !query ||
        company.name?.toLowerCase().includes(query) ||
        company.industry?.toLowerCase().includes(query) ||
        company.description?.toLowerCase().includes(query);

      const matchesIndustry =
        selectedIndustry === "All Industries" ||
        company.industry?.trim() === selectedIndustry;

      return matchesSearch && matchesIndustry;
    });
  }, [allCompanies, activeSearch, selectedIndustry]);

  const totalPages = Math.ceil(filteredCompanies.length / PAGE_SIZE);
  const visibleCompanies = filteredCompanies.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  function handleSearch(event) {
    event.preventDefault();
    setActiveSearch(search.trim());
    setPage(1);
  }

  function clearFilters() {
    setSearch("");
    setActiveSearch("");
    setSelectedIndustry("All Industries");
    setPage(1);
  }

  function changePage(newPage) {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (loading) {
    return (
      <main className="companies-page">
        <div className="companies-loading">
          <div className="loading-spinner" />
          <h2>Loading companies...</h2>
          <p>Fetching the PlaceX company directory.</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="companies-page">
        <div className="companies-error">
          <div className="error-icon">!</div>
          <h2>Unable to load companies</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Try Again</button>
        </div>
      </main>
    );
  }

  return (
    <main className="companies-page">
      <section className="companies-header">
        <div className="companies-header-content">
          <span className="section-label">PLACEX · COMPANY DIRECTORY</span>
          <h1>
            Explore <span>Companies.</span>
          </h1>
          <p>
            Explore placement companies, discover their industries, visit
            company websites and prepare for your next opportunity.
          </p>

          <div className="directory-hero-stats">
            <div>
              <strong>{allCompanies.length}</strong>
              <span>Companies</span>
            </div>
            <div>
              <strong>
                {allCompanies.filter((company) => company.website?.trim()).length}
              </strong>
              <span>Website records</span>
            </div>
            <div>
              <strong>{industries.length}</strong>
              <span>Industries</span>
            </div>
          </div>
        </div>
      </section>

      <section className="companies-content">
        <form className="companies-search-box" onSubmit={handleSearch}>
          <span className="search-icon" aria-hidden="true">⌕</span>
          <input
            type="search"
            placeholder="Search by company, industry or description..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search companies"
          />

          {search && (
            <button
              type="button"
              className="clear-search"
              onClick={() => {
                setSearch("");
                setActiveSearch("");
                setPage(1);
              }}
              aria-label="Clear search"
            >
              ×
            </button>
          )}

          <button type="submit" className="company-search-button">
            Search
          </button>
        </form>

        <div className="company-filter-row">
          <label htmlFor="industry-filter">Filter by industry</label>
          <select
            id="industry-filter"
            value={selectedIndustry}
            onChange={(event) => {
              setSelectedIndustry(event.target.value);
              setPage(1);
            }}
          >
            <option>All Industries</option>
            {industries.map((industry) => (
              <option key={industry} value={industry}>
                {industry}
              </option>
            ))}
          </select>

          {(activeSearch || selectedIndustry !== "All Industries") && (
            <button
              type="button"
              className="reset-company-filters"
              onClick={clearFilters}
            >
              Reset filters
            </button>
          )}
        </div>

        <div className="companies-result-info">
          <div>
            <strong>{filteredCompanies.length}</strong>{" "}
            {filteredCompanies.length === 1 ? "Company" : "Companies"} found
          </div>
          {activeSearch && (
            <div className="search-result-text">
              Search: <strong>“{activeSearch}”</strong>
            </div>
          )}
        </div>

        {visibleCompanies.length === 0 ? (
          <div className="no-companies">
            <div className="no-company-icon">⌕</div>
            <h2>No companies found</h2>
            <p>Try another search term or choose a different industry.</p>
            <button onClick={clearFilters}>Clear filters</button>
          </div>
        ) : (
          <div className="companies-grid">
            {visibleCompanies.map((company) => {
              const websiteUrl = getWebsiteUrl(company.website);

              return (
                <article className="company-directory-card" key={company.id}>
                  <div className="company-card-top">
                    <div className="company-logo-placeholder" aria-hidden="true">
                      {company.name?.trim().charAt(0).toUpperCase() || "C"}
                    </div>
                    <span className="company-number">#{company.id}</span>
                  </div>

                  <div className="company-card-body">
                    <h2>{company.name}</h2>
                    <p className="company-type">
                      {company.industry || "Industry not listed"}
                    </p>
                    <p className="company-description">
                      {company.description?.trim() ||
                        "Explore this company's placement history and interview preparation resources on PlaceX."}
                    </p>
                  </div>

                  <div className="company-card-footer">
                    {websiteUrl ? (
                      <a
                        className="company-website-link"
                        href={websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Official Website <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <span className="company-website-unavailable">
                        Website not available
                      </span>
                    )}

                    <Link
                      to={`/companies/${company.id}`}
                      className="company-details-link"
                    >
                      View Details <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {totalPages > 1 && (
          <nav className="companies-pagination" aria-label="Company pages">
            <button
              className="companies-pagination-arrow"
              disabled={page === 1}
              onClick={() => changePage(page - 1)}
              aria-label="Previous page"
            >
              ←
            </button>

            <div className="companies-page-numbers">
              {Array.from({ length: totalPages }, (_, index) => index + 1)
                .filter(
                  (pageNumber) =>
                    pageNumber === 1 ||
                    pageNumber === totalPages ||
                    Math.abs(pageNumber - page) <= 1
                )
                .reduce((result, pageNumber, index, pages) => {
                  if (index > 0 && pageNumber - pages[index - 1] > 1) {
                    result.push("dots-" + pageNumber);
                  }
                  result.push(pageNumber);
                  return result;
                }, [])
                .map((pageNumber) =>
                  typeof pageNumber === "string" ? (
                    <span className="pagination-dots" key={pageNumber}>
                      …
                    </span>
                  ) : (
                    <button
                      key={pageNumber}
                      className={`companies-page-number ${
                        page === pageNumber ? "active" : ""
                      }`}
                      onClick={() => changePage(pageNumber)}
                      aria-current={page === pageNumber ? "page" : undefined}
                    >
                      {pageNumber}
                    </button>
                  )
                )}
            </div>

            <button
              className="companies-pagination-arrow"
              disabled={page === totalPages}
              onClick={() => changePage(page + 1)}
              aria-label="Next page"
            >
              →
            </button>
          </nav>
        )}

        {filteredCompanies.length > 0 && (
          <p className="companies-pagination-info">
            Page <strong>{page}</strong> of{" "}
            <strong>{Math.max(totalPages, 1)}</strong>
          </p>
        )}
      </section>
    </main>
  );
}

export default Companies;

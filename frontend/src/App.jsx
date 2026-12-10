
import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import ZorvaLogo from "./ZorvaLogo";

import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Companies from "./pages/Companies";
import InterviewQuestions from "./pages/InterviewQuestions";
import Experiences from "./pages/Experiences";
import CompanyDetails from "./pages/CompanyDetails";
import AIAssistant from "./pages/AIAssistant";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Admin from "./pages/Admin";

import "./App.css";
import "./zorva-pages.css";

function readStoredUser() {
  try {
    const storedUser = sessionStorage.getItem("zorva_user");
    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    return null;
  }
}

function readStoredTheme() {
  try {
    const saved = localStorage.getItem("zorva-theme");
    if (saved === "dark" || saved === "light") {
      return saved;
    }
  } catch {
    /* ignore */
  }

  if (
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }

  return "light";
}

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [user, setUser] = useState(readStoredUser);
  const [theme, setTheme] = useState(readStoredTheme);

  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);

    try {
      localStorage.setItem("zorva-theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  useEffect(() => {
    // eslint-disable-next-line react/set-state-in-effect
    setUser(readStoredUser());
  }, [location.pathname]);

  useEffect(() => {
    function handleStorageChange() {
      setUser(readStoredUser());
    }

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("zorva_access_token");
    sessionStorage.removeItem("zorva_user");

    setUser(null);
    setProfileOpen(false);
    closeMenu();

    navigate("/login", { replace: true });
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/dashboard", label: "Dashboard" },
    { to: "/companies", label: "Companies" },
    { to: "/questions", label: "Interview Questions" },
    { to: "/experiences", label: "Experiences" },
    { to: "/ai-assistant", label: "AI Assistant" },
  ];

  if (user?.is_admin) {
    navLinks.push({ to: "/admin", label: "Admin" });
  }

  const isActiveLink = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }

    if (path === "/companies") {
      return (
        location.pathname === "/companies" ||
        location.pathname.startsWith("/companies/")
      );
    }

    return location.pathname === path;
  };

  const renderLinks = () => (
    <>
      {navLinks.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          onClick={closeMenu}
          className={isActiveLink(item.to) ? "active-nav-link" : ""}
          aria-current={isActiveLink(item.to) ? "page" : undefined}
        >
          {item.label}
        </Link>
      ))}

      <a href="/#faq" onClick={closeMenu}>
        FAQ
      </a>
    </>
  );

  const renderProfile = () => (
    <div className="profile-menu">
      <button
        type="button"
        className="profile-avatar"
        onClick={() => setProfileOpen((open) => !open)}
        aria-label="Open profile menu"
        aria-expanded={profileOpen}
        aria-haspopup="true"
      >
        {(user?.name || "A").trim().charAt(0).toUpperCase()}
      </button>

      {profileOpen && (
        <div className="profile-dropdown">
          <div className="profile-dropdown-name">
            {user?.name || "Welcome"}
          </div>

          <div className="profile-dropdown-status">
            <span className="profile-online-dot" />
            Logged in
          </div>

          <button
            type="button"
            className="profile-logout"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );

  return (
    <nav className="navbar" aria-label="Primary">
      <div className="navbar-inner">
        <Link
          to="/"
          className="logo-link"
          onClick={closeMenu}
          aria-label="ZORVA Home"
        >
          <ZorvaLogo tagline />
        </Link>

        <div className="nav-links">
          {renderLinks()}
          {user ? (
            renderProfile()
          ) : (
            <Link
              to="/login"
              className="login-btn"
              onClick={closeMenu}
            >
              Login
            </Link>
          )}
        </div>

        <button
          className="theme-toggle"
          type="button"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          title={theme === "dark" ? "Light mode" : "Dark mode"}
        >
          {theme === "dark" ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>

        <button
          className="menu-btn"
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu" id="mobile-menu">
          {renderLinks()}

          {user ? (
            renderProfile()
          ) : (
            <Link to="/login" onClick={closeMenu}>
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navigation />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/register" element={<Register />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/companies/:id" element={<CompanyDetails />} />
        <Route path="/questions" element={<InterviewQuestions />} />
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/ai-assistant" element={<AIAssistant />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

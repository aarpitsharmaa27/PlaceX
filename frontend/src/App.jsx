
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

import "./App.css";

function readStoredUser() {
  try {
    const storedUser = sessionStorage.getItem("placex_user");
    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    return null;
  }
}

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [user, setUser] = useState(readStoredUser);

  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = () => {
    setMenuOpen(false);
  };

  useEffect(() => {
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
    sessionStorage.removeItem("placex_access_token");
    sessionStorage.removeItem("placex_user");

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
    <nav className="navbar">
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
          className="menu-btn"
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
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
      </Routes>
    </BrowserRouter>
  );
}

export default App;

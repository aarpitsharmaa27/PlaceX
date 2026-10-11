
import { useState } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import logo from "./assets/placex-logo.png";

import Home from "./pages/Home";
import Companies from "./pages/Companies";
import InterviewQuestions from "./pages/InterviewQuestions";
import Experiences from "./pages/Experiences";
import CompanyDetails from "./pages/CompanyDetails";
import AIAssistant from "./pages/AIAssistant";

import "./App.css";

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/companies", label: "Companies" },
    { to: "/questions", label: "Interview Questions" },
    { to: "/experiences", label: "Experiences" },
    { to: "/ai-assistant", label: "AI Assistant" },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="logo-link" onClick={closeMenu}>
          <img src={logo} alt="PlaceX" className="logo" />
        </Link>

        <div className="nav-links">
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={
                location.pathname === item.to ||
                (item.to === "/companies" &&
                  location.pathname.startsWith("/companies/"))
                  ? "active-nav-link"
                  : ""
              }
            >
              {item.label}
            </Link>
          ))}
          <a href="/#faq">FAQ</a>
        </div>

        <button className="login-btn" type="button">
          Login
        </button>

        <button
          className="menu-btn"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          {navLinks.map((item) => (
            <Link key={item.to} to={item.to} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}
          <a href="/#faq" onClick={closeMenu}>FAQ</a>
          <button className="mobile-login-btn" type="button">
            Login
          </button>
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
        <Route path="/companies" element={<Companies />} />
        <Route path="/companies/:id" element={<CompanyDetails />} />
        <Route path="/questions" element={<InterviewQuestions />} />
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/ai-assistant" element={<AIAssistant />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

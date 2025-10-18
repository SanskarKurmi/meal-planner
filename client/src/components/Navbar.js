
// src/components/Navbar.js
import React, { useState, useContext, useEffect, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";
import { RxHamburgerMenu, RxCross2 } from "react-icons/rx";
import "../styles/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [navState, setNavState] = useState("visible"); // "visible" | "scrolled"

  const { currentUser, logout } = useAuth();
  const { theme, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);
  const navbarRef = useRef(null);

  // close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // set CSS var for navbar height so content can use it for top padding
  useEffect(() => {
    const setHeightVar = () => {
      const nav = navbarRef.current || document.querySelector(".navbar");
      if (!nav) return;
      document.documentElement.style.setProperty(
        "--navbar-height",
        `${nav.offsetHeight}px`
      );
    };
    setHeightVar();
    window.addEventListener("resize", setHeightVar);
    return () => window.removeEventListener("resize", setHeightVar);
  }, []);

  // scroll behavior → visible or scrolled (translucent). never completely hidden.
  useEffect(() => {
    let lastY = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 80) {
        setNavState("visible");
      } else if (currentY > lastY && currentY > 120) {
        // scrolling down -> show translucent overlay
        setNavState("scrolled");
      } else if (currentY < lastY - 40) {
        // scrolling up quickly -> visible (solid)
        setNavState("visible");
      }
      lastY = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Add/remove body class for menu-open to adjust content padding
  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  const handleLogout = async () => {
    const confirmLogout = window.confirm("Are you sure you want to log out?");
    if (!confirmLogout) return; // exit if user cancels

    try {
      await logout();
      navigate("/login");
    } catch (err) {
      console.error("Logout failed", err);
      alert("Logout failed. Please try again.");
    }
  };

  return (
    <nav ref={navbarRef} className={`navbar ${theme} ${navState}`}>
      <div className="nav-logo">
        <NavLink to="/" className="logo-link">
          <span className="logo-icon" aria-hidden="true">🍴</span>
          <span className="logo-text">
            <span className="logo-primary">Dish</span>
            <span className="logo-accent">Covery</span>
          </span>
        </NavLink>
      </div>

      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li><NavLink to="/" end className="nav-link" onClick={() => setMenuOpen(false)}>Home</NavLink></li>
        <li><NavLink to="/planner" className="nav-link" onClick={() => setMenuOpen(false)}>Planner</NavLink></li>
        <li><NavLink to="/recipes" className="nav-link" onClick={() => setMenuOpen(false)}>Recipes</NavLink></li>
        <li><NavLink to="/meals" className="nav-link" onClick={() => setMenuOpen(false)}>Meals</NavLink></li>
        <li><NavLink to="/recipespage" className="nav-link" onClick={() => setMenuOpen(false)}>My-Recipe</NavLink></li>
      </ul>

      <div className="nav-actions">
        <div className="profile-dropdown" ref={dropdownRef}>
          <span className="profile-icon" onClick={() => setDropdownOpen((s) => !s)} role="button" aria-haspopup="menu" aria-expanded={dropdownOpen}>👤</span>

          <div className={`dropdown-menu ${dropdownOpen ? "show" : ""}`}>
            {currentUser ? (
              <>
                <span className="dropdown-item">Hi, {currentUser.email}</span>
                <button className="dropdown-item" onClick={handleLogout}>Logout?</button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="dropdown-item">Log In</NavLink>
                <NavLink to="/signup" className="dropdown-item">Sign Up</NavLink>
              </>
            )}
          </div>
        </div>

        <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === "light" ? "🌙" : "☀️"}
        </button>
      </div>

      <button className={`menu-toggle ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen((s) => !s)} aria-label="Toggle menu">
        {menuOpen ? <RxCross2 /> : <RxHamburgerMenu />}
      </button>
    </nav>
  );
}

export default Navbar;

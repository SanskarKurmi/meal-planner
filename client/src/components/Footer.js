// src/components/Footer.js
import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/Footer.css";

function Footer() {
  const { theme } = useContext(ThemeContext);
  
  return (
    <footer className={`footer ${theme}`}>
      <div className="footer-left">
        <p>© {new Date().getFullYear()} Meal Planner. All Rights Reserved.</p>
      </div>

      <div className="footer-center">
        <p>Eat Healthy • Live Better 🍃</p>
      </div>

      <div className="footer-right">
        <a href="https://www.linkedin.com/in/sanskarkurmi29" target="_blank" rel="noreferrer">
          <i className="fab fa-linkedin"></i>
        </a>
        <a href="https://github.com/SanskarKurmi" target="_blank" rel="noreferrer">
          <i className="fab fa-github"></i>
        </a>
        <a href="https://www.hackerrank.com/profile/sanskarkurmi12" target="_blank" rel="noreferrer">
          <i className="fab fa-hackerrank"></i>
        </a>
      </div>
    </footer>
  );
}

export default Footer;

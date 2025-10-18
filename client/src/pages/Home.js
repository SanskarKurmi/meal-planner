// client/src/pages/Home.js
import React from "react";
import { NavLink } from "react-router-dom";
import Features from "../components/Features";
import "../styles/Home.css";
import Testimonials from "../components/Testimonials";

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Plan Your Meals, Live Healthier</h1>
          <p className="hero-subtitle">
            Organize your meals, explore delicious recipes, and achieve your
            health goals with ease.
          </p>

          <div className="hero-buttons">
            <NavLink to="/planner" className="btn primary-btn">
              Start Planning
            </NavLink>
            <NavLink to="/recipes" className="btn secondary-btn">
              Explore Recipes
            </NavLink>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
            alt="Meal planning"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="features-wrapper">
        <Features />
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-wrapper">
        <Testimonials />
      </section>
    </>
  );
}

export default Home;

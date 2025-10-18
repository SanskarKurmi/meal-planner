import React from "react";
import { FaUtensils, FaAppleAlt, FaLightbulb } from "react-icons/fa";
import "../styles/Features.css";

function Features() {
  const features = [
    {
      icon: <FaUtensils className="feature-icon" />,
      title: "Meal Planning",
      desc: "Easily organize your weekly meals and grocery lists.",
    },
    {
      icon: <FaAppleAlt className="feature-icon" />,
      title: "Healthy Recipes",
      desc: "Discover nutritious and delicious recipes tailored to you.",
    },
    {
      icon: <FaLightbulb className="feature-icon" />,
      title: "Personalized Suggestions",
      desc: "Get smart recommendations based on your preferences.",
    },
  ];

  return (
    <section className="features">
      <h2 className="features-title">Why Choose Meal Planner?</h2>
      <div className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            {feature.icon}
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;

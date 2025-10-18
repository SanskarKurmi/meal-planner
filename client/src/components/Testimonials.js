// src/components/Testimonials.js
import React, { useState, useEffect } from "react";
import "../styles/Testimonials.css";

const testimonials = [
  {
    text: "Meal Planner has completely changed the way I cook. Healthy eating feels effortless now!",
    author: "Ananya Sharma, Marketing Professional",
    image: "https://via.placeholder.com/80?text=👤",
  },
  {
    text: "As a student, this app saves me time and money. I love the quick recipe suggestions!",
    author: "Rahul Mehta, College Student",
    image: "https://via.placeholder.com/80?text=👤",
  },
  {
    text: "Finally, a meal app that understands fitness goals. The personalized plans are amazing!",
    author: "Priya Singh, Fitness Enthusiast",
    image: "https://via.placeholder.com/80?text=👤",
  },
  {
    text: "I used to spend hours figuring out what to cook. Now I plan meals in minutes!",
    author: "Vikram Patel, Software Engineer",
    image: "https://via.placeholder.com/80?text=👤",
  },
  {
    text: "As a mom of two, this app makes it so much easier to plan balanced meals for my family.",
    author: "Neha Verma, Homemaker",
    image: "https://via.placeholder.com/80?text=👤",
  },
  {
    text: "The recipes are not only healthy but also delicious. I’ve discovered so many new dishes!",
    author: "Rohit Khanna, Food Enthusiast",
    image: "https://via.placeholder.com/80?text=👤",
  },
  {
    text: "I’ve been able to stay consistent with my diet thanks to the weekly planner feature.",
    author: "Kavya Rao, Dietitian",
    image: "https://via.placeholder.com/80?text=👤",
  },
  {
    text: "Love the simplicity! Clean design, easy navigation, and it keeps me on track every week.",
    author: "Arjun Nair, Young Professional",
    image: "https://via.placeholder.com/80?text=👤",
  },
];

function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide every 5s
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="testimonials">
      <h2 className="testimonials-title">What Our Users Say</h2>
      <div className="testimonial-card">
        <div className="testimonial-header">
          <img
            src={testimonials[currentIndex].image}
            alt={testimonials[currentIndex].author}
            className="testimonial-avatar"
          />
          <h4 className="testimonial-author">{testimonials[currentIndex].author}</h4>
        </div>
        <p className="testimonial-text">“{testimonials[currentIndex].text}”</p>
      </div>

      <div className="testimonial-buttons">
        <button onClick={prevSlide} className="testimonial-btn">‹</button>
        <button onClick={nextSlide} className="testimonial-btn">›</button>
      </div>
    </section>
  );
}

export default Testimonials;

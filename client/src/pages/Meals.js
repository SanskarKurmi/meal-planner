import React, { useEffect, useState } from "react";
import { getMeals, addMeal, deleteMeal } from "../api/mealsApi";
import "../styles/Meals.css";

const Meals = () => {
  const [meals, setMeals] = useState([]);
  const [mealName, setMealName] = useState("");
  const [mealType, setMealType] = useState("breakfast");

  useEffect(() => {
    fetchMeals();
  }, []);

  const fetchMeals = async () => {
    try {
      const res = await getMeals();
      setMeals(res.data);
    } catch (err) {
      console.error("Error fetching meals:", err);
    }
  };

  const handleAddMeal = async (e) => {
    e.preventDefault();
    try {
      await addMeal({ meal_name: mealName, meal_type: mealType });
      setMealName("");
      setMealType("breakfast");
      fetchMeals();
    } catch (err) {
      console.error("Error adding meal:", err);
    }
  };

  const handleDeleteMeal = async (id) => {
    try {
      await deleteMeal(id);
      fetchMeals();
    } catch (err) {
      console.error("Error deleting meal:", err);
    }
  };

  return (
    <div className="meals-container">
      <h2>🍽️ Meals</h2>
      <form className="meal-form" onSubmit={handleAddMeal}>
        <input
          type="text"
          placeholder="Meal Name"
          value={mealName}
          onChange={(e) => setMealName(e.target.value)}
          required
        />
        <select value={mealType} onChange={(e) => setMealType(e.target.value)}>
          <option value="breakfast">Breakfast</option>
          <option value="lunch">Lunch</option>
          <option value="dinner">Dinner</option>
          <option value="snack">Snack</option>
        </select>
        <button type="submit">Add</button>
      </form>

      <div className="meals-list">
        {meals.map((meal) => (
          <div key={meal.meal_id} className="meal-card">
            <h3>{meal.meal_name}</h3>
            <p className="meal-type"><strong>Type : </strong>{meal.meal_type}</p>
            <button
              className="delete-btn"
              onClick={() => handleDeleteMeal(meal.meal_id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Meals;

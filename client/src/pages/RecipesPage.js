import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/RecipesPage.css";

const RecipesPage = () => {
  const [recipes, setRecipes] = useState([]);
  const [meals, setMeals] = useState([]);
  const [form, setForm] = useState({
    meal_id: "",
    recipe_name: "",
    description: "",
    calories: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRecipes();
    fetchMeals();
  }, []);

  const fetchRecipes = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get("http://localhost:5000/api/recipes");
      setRecipes(res.data);
    } catch (err) {
      setError("Failed to fetch recipes. Please try again.");
      console.error("Error fetching recipes:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchMeals = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/meals");
      setMeals(res.data);
    } catch (err) {
      console.error("Error fetching meals:", err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    if (!form.meal_id || !form.recipe_name) {
      setError("Please fill in all required fields");
      setLoading(false);
      return;
    }
    try {
      await axios.post("http://localhost:5000/api/recipes", form);
      setForm({ meal_id: "", recipe_name: "", description: "", calories: "" });
      fetchRecipes();
    } catch (err) {
      setError("Failed to add recipe. Please try again.");
      console.error("Error adding recipe:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/recipes/${id}`);
      fetchRecipes();
    } catch (err) {
      console.error("Error deleting recipe:", err);
    }
  };

  return (
    <div className="recipes-container">
      <h2 className="recipes-title">My Recipes</h2>

      {error && <div className="error-message">{error}</div>}

      {/* Fixed-height Recipe Form */}
      <form className="recipes-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="meal_id">Select Meal</label>
          <select
            id="meal_id"
            name="meal_id"
            value={form.meal_id}
            onChange={handleChange}
            required
          >
            <option value="">Choose a meal...</option>
            {meals.map((meal) => (
              <option key={meal.meal_id} value={meal.meal_id}>
                {meal.meal_name} ({meal.meal_type})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="recipe_name">Recipe Name</label>
          <input
            id="recipe_name"
            type="text"
            name="recipe_name"
            placeholder="Enter recipe name"
            value={form.recipe_name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            placeholder="Enter recipe description"
            value={form.description}
            onChange={handleChange}
            rows="3"
          />
        </div>

        <div className="form-group">
          <label htmlFor="calories">Calories</label>
          <input
            id="calories"
            type="number"
            name="calories"
            placeholder="Enter calorie count"
            value={form.calories}
            onChange={handleChange}
            min="0"
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Recipe"}
        </button>
      </form>

      {/* Recipe Cards Start Below Viewport */}
      {loading ? (
        <p>Loading recipes...</p>
      ) : (
        <ul className="recipes-list">
          {recipes.map((recipe) => (
            <li key={recipe.recipe_id} className="recipe-item">
              <h3>{recipe.recipe_name}</h3>
              <p className="recipe-meal">
                <strong>Meal:</strong> {recipe.meal_name}
              </p>
              {recipe.description && (
                <p className="recipe-description">
                  <strong>Desc:</strong> {recipe.description}
                </p>
              )}
              {recipe.calories && (
                <p className="recipe-calories">
                  <strong>Calories:</strong> {recipe.calories}
                </p>
              )}
              <button
                onClick={() => handleDelete(recipe.recipe_id)}
                className="delete-btn"
              >
                Delete Recipe
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RecipesPage;

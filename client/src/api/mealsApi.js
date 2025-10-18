import axios from "axios";

const API_URL = "http://localhost:5000/api/meals";

// Get all meals
export const getMeals = () => axios.get(API_URL);

// Create a new meal
export const addMeal = (meal) => axios.post(API_URL, meal);

// Delete a meal
export const deleteMeal = (id) => axios.delete(`${API_URL}/${id}`);

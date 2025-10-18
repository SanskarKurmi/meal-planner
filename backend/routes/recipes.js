const express = require("express");
const db = require("../db");
const axios = require("axios");
const router = express.Router();

router.get("/search", async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).json({ error: "Query is required" });

    let results = [];

    // Try Spoonacular first
    try {
      const spoonRes = await axios.get(
        "https://api.spoonacular.com/recipes/complexSearch",
        {
          params: {
            apiKey: process.env.SPOONACULAR_API_KEY,
            query,
            number: 12,
            addRecipeInformation: true,
          },
        }
      );
      results = spoonRes.data?.results?.map((r) => ({
        id: r.id,
        title: r.title,
        image: r.image,
        sourceUrl: r.sourceUrl || "",
        summary: r.summary || r.instructions || "No description available",
      })) || [];
    } catch (err) {
      console.warn("⚠️ Spoonacular API failed:", err.message);
    }

    // If Spoonacular empty, fallback to TheMealDB
    if (!results.length) {
      console.log("🔁 Falling back to TheMealDB...");
      try {
        const mealRes = await axios.get(
          "https://www.themealdb.com/api/json/v1/1/search.php",
          { params: { s: query } }
        );

        if (mealRes.data && mealRes.data.meals) {
          results = mealRes.data.meals.map((m) => ({
            id: `mealdb-${m.idMeal}`,
            title: m.strMeal,
            image: m.strMealThumb,
            sourceUrl: m.strSource || m.strYoutube || "",
            summary:
              m.strInstructions?.slice(0, 600) || "No description available",
          }));
        }
      } catch (err) {
        console.warn("⚠️ TheMealDB API failed:", err.message);
      }
    }

    if (!results.length) {
      return res.json([]);
    }

    res.json(results);
  } catch (err) {
    console.error("Error fetching recipes:", err.message);
    res.status(500).json({ error: "Failed to fetch recipes" });
  }
});

// Other CRUD routes remain unchanged
router.get("/", (req, res) => {
  db.query(
    `SELECT r.recipe_id, r.recipe_name, r.description, r.calories, r.meal_id, 
            m.meal_name, m.meal_type, u.name AS added_by
     FROM Recipes r
     LEFT JOIN Meals m ON r.meal_id = m.meal_id
     LEFT JOIN Users u ON r.added_by_user_id = u.user_id
     ORDER BY r.recipe_id DESC`,
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  db.query(
    `SELECT r.recipe_id, r.recipe_name, r.description, r.calories, r.meal_id,
            m.meal_name, i.ingredient_name, ri.quantity
     FROM Recipes r
     LEFT JOIN Meals m ON r.meal_id = m.meal_id
     LEFT JOIN RecipeIngredients ri ON r.recipe_id = ri.recipe_id
     LEFT JOIN Ingredients i ON ri.ingredient_id = i.ingredient_id
     WHERE r.recipe_id = ?`,
    [id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
});

router.post("/", (req, res) => {
  const { meal_id, recipe_name, description, calories, added_by_user_id } =
    req.body;
  db.query(
    "INSERT INTO Recipes (meal_id, recipe_name, description, calories, added_by_user_id) VALUES (?, ?, ?, ?, ?)",
    [
      meal_id || null,
      recipe_name,
      description || null,
      calories || null,
      added_by_user_id || null,
    ],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Recipe created", recipeId: result.insertId });
    }
  );
});

router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { recipe_name, description, calories } = req.body;
  db.query(
    "UPDATE Recipes SET recipe_name = ?, description = ?, calories = ? WHERE recipe_id = ?",
    [recipe_name, description, calories, id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Recipe updated" });
    }
  );
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM Recipes WHERE recipe_id = ?", [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Recipe deleted" });
  });
});

module.exports = router;

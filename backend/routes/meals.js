const express = require("express");
const db = require("../db");
const router = express.Router();

// GET all meals
router.get("/", (req, res) => {
  db.query("SELECT * FROM Meals", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET meal by ID
router.get("/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM Meals WHERE meal_id = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results[0] || {});
  });
});

// CREATE meal
router.post("/", (req, res) => {
  const { meal_name, meal_type } = req.body;
  db.query(
    "INSERT INTO Meals (meal_name, meal_type) VALUES (?, ?)",
    [meal_name, meal_type],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Meal created", mealId: result.insertId });
    }
  );
});

// UPDATE meal
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { meal_name, meal_type } = req.body;
  db.query(
    "UPDATE Meals SET meal_name = ?, meal_type = ? WHERE meal_id = ?",
    [meal_name, meal_type, id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Meal updated" });
    }
  );
});

// DELETE meal
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM Meals WHERE meal_id = ?", [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Meal deleted" });
  });
});

module.exports = router;

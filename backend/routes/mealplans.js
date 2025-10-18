// backend/routes/mealplans.js
const express = require("express");
const db = require("../db");
const router = express.Router();

/**
 * Helper: format a DB date to YYYY-MM-DD safe string (if you need it server-side)
 * Not strictly required here but handy for logging.
 */
function toISODateString(val) {
  if (!val) return null;
  const d = new Date(val);
  if (isNaN(d)) return val;
  return d.toISOString().slice(0, 10);
}

/**
 * Create meal plan (client sends firebase_uid)
 */
router.post("/", (req, res) => {
  const { firebase_uid, plan_name, start_date, end_date } = req.body;
  if (!firebase_uid || !plan_name || !start_date || !end_date) {
    return res.status(400).json({ error: "firebase_uid, plan_name, start_date, end_date required" });
  }

  // Resolve firebase_uid -> numeric user_id
  db.query("SELECT user_id FROM Users WHERE firebase_uid = ?", [firebase_uid], (err, results) => {
    if (err) {
      console.error("User lookup error (POST):", err);
      return res.status(500).json({ error: err.message });
    }
    if (!results.length) {
      return res.status(404).json({ error: "User not found. Please sync user first." });
    }

    const user_id = results[0].user_id;
    db.query(
      "INSERT INTO MealPlans (user_id, plan_name, start_date, end_date) VALUES (?, ?, ?, ?)",
      [user_id, plan_name, start_date, end_date],
      (err, result) => {
        if (err) {
          console.error("Insert MealPlan error:", err);
          return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ message: "Meal plan created", planId: result.insertId });
      }
    );
  });
});

/**
 * Update meal plan (ensure ownership)
 * Expect body: { plan_name, start_date, end_date, firebase_uid }
 */
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { plan_name, start_date, end_date, firebase_uid } = req.body;

  if (!firebase_uid || !plan_name || !start_date || !end_date) {
    return res.status(400).json({ error: "firebase_uid, plan_name, start_date, end_date required" });
  }

  // Resolve user
  db.query("SELECT user_id FROM Users WHERE firebase_uid = ?", [firebase_uid], (err, results) => {
    if (err) {
      console.error("User lookup error (PUT):", err);
      return res.status(500).json({ error: err.message });
    }
    if (!results.length) {
      return res.status(404).json({ error: "User not found. Please sync user first." });
    }
    const user_id = results[0].user_id;

    // Update only if the plan belongs to the user (ownership guard)
    db.query(
      "UPDATE MealPlans SET plan_name = ?, start_date = ?, end_date = ? WHERE plan_id = ? AND user_id = ?",
      [plan_name, start_date, end_date, id, user_id],
      (err, result) => {
        if (err) {
          console.error("Update MealPlan error:", err);
          return res.status(500).json({ error: err.message });
        }
        if (result.affectedRows === 0) {
          // either plan doesn't exist OR user doesn't own it
          return res.status(404).json({ error: "Meal plan not found or not owned by this user." });
        }
        res.json({ message: "Meal plan updated successfully." });
      }
    );
  });
});

/**
 * Get mealplans for a user by firebase_uid (resolve -> query by user_id)
 */
router.get("/user/:firebase_uid", (req, res) => {
  const { firebase_uid } = req.params;
  db.query("SELECT user_id FROM Users WHERE firebase_uid = ?", [firebase_uid], (err, results) => {
    if (err) {
      console.error("User lookup error (GET user plans):", err);
      return res.status(500).json({ error: err.message });
    }
    if (!results.length) return res.status(404).json({ error: "User not found" });
    const user_id = results[0].user_id;
    db.query(
      "SELECT plan_id, plan_name, start_date, end_date FROM MealPlans WHERE user_id = ? ORDER BY start_date DESC",
      [user_id],
      (err, plans) => {
        if (err) {
          console.error("Fetch MealPlans error:", err);
          return res.status(500).json({ error: err.message });
        }
        res.json(plans);
      }
    );
  });
});

/**
 * Delete meal plan
 */
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM MealPlans WHERE plan_id = ?", [id], (err, result) => {
    if (err) {
      console.error("Delete MealPlan error:", err);
      return res.status(500).json({ error: err.message });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Meal plan not found" });
    }
    res.json({ message: "Meal plan deleted" });
  });
});

module.exports = router;

// routes/users.js
const express = require("express");
const db = require("../db");
const router = express.Router();

// --- Sync Firebase user to Users table ---
// Always expect { firebase_uid, email, name }
router.post("/sync-firebase-user", (req, res) => {
  const { firebase_uid, email } = req.body;
  const name = req.body.name || (email ? email.split("@")[0] : null);

  if (!firebase_uid || !email) {
    return res
      .status(400)
      .json({ error: "firebase_uid and email are required" });
  }

  // ✅ Insert if new, or update name/email if firebase_uid already exists
  const sql = `
    INSERT INTO Users (firebase_uid, name, email)
    VALUES (?, ?, ?)
    ON DUPLICATE KEY UPDATE
      name = VALUES(name),
      email = VALUES(email)
  `;

  db.query(sql, [firebase_uid, name, email], (err, result) => {
    if (err) {
      console.error("Error syncing Firebase user:", err);
      return res.status(500).json({ error: err.message });
    }

    // ✅ Fetch the numeric user_id too (important for debugging and consistency)
    db.query(
      "SELECT user_id, firebase_uid, name, email FROM Users WHERE firebase_uid = ?",
      [firebase_uid],
      (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({
          message: "User synced successfully",
          user: rows[0],
        });
      }
    );
  });
});

// ✅ Get user by Firebase UID
router.get("/firebase/:firebase_uid", (req, res) => {
  const { firebase_uid } = req.params;

  db.query(
    "SELECT user_id, firebase_uid, name, email FROM Users WHERE firebase_uid = ?",
    [firebase_uid],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!results.length)
        return res.status(404).json({ error: "User not found" });

      res.json(results[0]);
    }
  );
});

module.exports = router;

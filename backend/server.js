const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
const userRoutes = require("./routes/users");
const mealRoutes = require("./routes/meals");
const recipeRoutes = require("./routes/recipes");
const mealPlanRoutes = require("./routes/mealplans");

app.use("/api/users", userRoutes);
app.use("/api/meals", mealRoutes);
app.use("/api/recipes", recipeRoutes);
app.use("/api/mealplans", mealPlanRoutes);

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("🚀 Meal Planner API is running...");
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/Recipes.css";

function Recipes() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState(() => {
    const saved = localStorage.getItem("recipes");
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("Search to discover new recipes 🍴");

  // persist recipes
  useEffect(() => {
    localStorage.setItem("recipes", JSON.stringify(recipes));
  }, [recipes]);

  // 🔍 Search handler
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) {
      setMessage("Please enter a recipe name to search.");
      return;
    }

    setLoading(true);
    setMessage("");
    setRecipes([]);

    try {
      const res = await axios.get("http://localhost:5000/api/recipes/search", {
        params: { query },
      });

      if (!res.data || res.data.length === 0) {
        setMessage("Recipe not available. Try another dish 🍽️");
      } else {
        setRecipes(res.data);
      }
    } catch (err) {
      console.error("Error fetching recipes:", err);
      setMessage("Failed to load recipes. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // 🧹 Clear results
  const handleClear = () => {
    setQuery("");
    setRecipes([]);
    setMessage("Search to discover new recipes 🍴");
  };

  return (
    <div className="recipes-page">
      <h1 className="recipes-title">Explore Recipes</h1>

      {/* 🔍 Search Bar */}
      <form className="recipe-search" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search for a recipe..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>

        {recipes.length > 0 && (
          <button
            type="button"
            className="clear-btn"
            onClick={handleClear}
            disabled={loading}
          >
            Clear Results
          </button>
        )}
      </form>

      {/* 🧾 Message */}
      {!loading && message && <p className="no-results">{message}</p>}

      {/* 🍲 Recipes */}
      <div className="recipes-grid">
        {loading ? (
          <p className="loading-text">Fetching recipes...</p>
        ) : (
          recipes.map((recipe) => (
            <div key={recipe.id || recipe.recipe_id} className="recipe-card">
              <img
                src={recipe.image}
                alt={recipe.title || recipe.recipe_name}
                onError={(e) => (e.target.src = "https://via.placeholder.com/300")}
              />
              <h3 className="recipe-title">
                {recipe.title || recipe.recipe_name}
              </h3>

              <div className="card-content">
                <div
                  className="card-text"
                  dangerouslySetInnerHTML={{
                    __html:
                      (recipe.summary ||
                        recipe.description ||
                        "No description available"
                      ).slice(0, 700) + "...",
                  }}
                />

                {recipe.sourceUrl || recipe.source_url ? (
                  <a
                    href={recipe.sourceUrl || recipe.source_url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Recipe
                  </a>
                ) : (
                  <span className="no-link">Source not available</span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Recipes;

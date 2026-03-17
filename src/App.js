import React, { useState } from "react";
import RecipeCard from "./RecipeCard";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [loading, setLoading] = useState(false);

  const searchRecipes = async () => {
    if (!search) return;

    setLoading(true);

    const response = await fetch(
      `https://api.spoonacular.com/recipes/complexSearch?query=${search}&diet=vegetarian&number=12&apiKey=569121ff6e6c410fa36e470718a62e83`
    );

    const data = await response.json();
    setRecipes(data.results || []);
    setLoading(false);
  };

  const toggleDetails = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const toggleFavorite = (recipe) => {
    const exists = favorites.find((r) => r.id === recipe.id);

    if (exists) {
      setFavorites(favorites.filter((r) => r.id !== recipe.id));
    } else {
      setFavorites([...favorites, recipe]);
    }
  };

  return (
    <div className="appLayout">
      <aside className="sidebar">
        <h2>❤️ Favorites</h2>
        <p className="favoriteCount">Saved: {favorites.length}</p>

        {favorites.length === 0 ? (
          <p className="emptySidebar">No favorite recipes yet.</p>
        ) : (
          <div className="favoriteList">
            {favorites.map((recipe) => (
              <div key={recipe.id} className="favoriteItem">
                <img src={recipe.image} alt={recipe.title} />
                <div>
                  <p>{recipe.title}</p>
                  <button onClick={() => toggleFavorite(recipe)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </aside>

      <main className="mainContent">
        <div className="container">
          <h1>🍲 Recipe Finder</h1>

          <div className="searchBox">
            <input
              type="text"
              placeholder="Search vegetarian recipes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button onClick={searchRecipes}>Search</button>
          </div>

          {loading && <p>Loading recipes...</p>}

          {!loading && recipes.length === 0 && (
            <p className="emptyMessage">Search for a recipe to see results.</p>
          )}

          <div className="recipeGrid">
            {recipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                expandedId={expandedId}
                toggleDetails={toggleDetails}
                toggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

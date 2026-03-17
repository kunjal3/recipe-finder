import React from "react";

function RecipeCard({ recipe, expandedId, toggleDetails, toggleFavorite }) {
  return (
    <div className="card">
      <h3>{recipe.title}</h3>

      <img src={recipe.image} alt={recipe.title} />

      <button onClick={() => toggleDetails(recipe.id)}>
        {expandedId === recipe.id ? "Hide Details" : "Show Details"}
      </button>

      <button onClick={() => toggleFavorite(recipe)}>Favorite ❤️</button>

      {expandedId === recipe.id && (
        <p className="instructions">
          Ready in {recipe.readyInMinutes} minutes
        </p>
      )}
    </div>
  );
}

export default RecipeCard;
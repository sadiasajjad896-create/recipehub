import "./RecipeDetails.css";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getRecipeById } from "../services/recipeService";

function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const data = await getRecipeById(id);
        setRecipe(data);
      } catch (error) {
        console.error("Error fetching recipe:", error);
      }
    };

    fetchRecipe();
  }, [id]);

  if (!recipe) {
    return <h2 className="loading">Loading Recipe...</h2>;
  }

  return (
    <div className="recipe-details">

      <button
        className="back-btn"
        onClick={() => navigate("/")}
      >
        ← Back to Home
      </button>

      <img
        src={recipe.image}
        alt={recipe.title}
        className="recipe-banner"
      />

      <h1>{recipe.title}</h1>

      <div className="recipe-info">
        <span>🌍 {recipe.cuisine}</span>
        <span>🍽 {recipe.category}</span>
      </div>

      <h2>Ingredients</h2>

      <p className="instructions">
        Ingredients information will be added soon.
      </p>

      <h2>Instructions</h2>

      <p className="instructions">
        {recipe.instructions}
      </p>

      {recipe.youtube && (
        <a
          href={recipe.youtube}
          target="_blank"
          rel="noopener noreferrer"
          className="youtube-btn"
        >
          ▶ Watch Full Recipe on YouTube
        </a>
      )}

    </div>
  );
}

export default RecipeDetails;
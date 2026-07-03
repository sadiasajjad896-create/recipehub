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
      src={recipe.strMealThumb}
      alt={recipe.strMeal}
      className="recipe-banner"
    />

    <h1>{recipe.strMeal}</h1>

    <div className="recipe-info">
      <span>🌍 {recipe.strArea}</span>
      <span>🍽 {recipe.strCategory}</span>
    </div>

    <h2>Ingredients</h2>

    <ul className="ingredients-list">
      {Array.from({ length: 20 }, (_, i) => {
        const ingredient = recipe[`strIngredient${i + 1}`];
        const measure = recipe[`strMeasure${i + 1}`];

        if (!ingredient) return null;

        return (
          <li key={i}>
            ✅ {measure} {ingredient}
          </li>
        );
      })}
    </ul>

    <h2>Instructions</h2>

    <p className="instructions">
      {recipe.strInstructions}
    </p>
    {recipe.strYoutube && (
  <a
    href={recipe.strYoutube}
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
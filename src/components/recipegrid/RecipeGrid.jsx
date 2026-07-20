import "./RecipeGrid.css";
import RecipeCard from "../recipecard/RecipeCard";

function RecipeGrid({
  recipes,
  hasSearched = false,
  title = "Featured Recipes",
}) {
  
  return (
    <section className="recipe-grid" id="recipes">
      <h2>{title}</h2>

      <div className="recipe-container">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.idMeal}
            id={recipe.idMeal}
            image={recipe.strMealThumb}
            title={recipe.strMeal}
            rating="4.8"
            time="N/A"
            cuisine={`${recipe.strArea} • ${recipe.strCategory}`}
          />
        ))}
      </div>
    </section>
  );
}

export default RecipeGrid;
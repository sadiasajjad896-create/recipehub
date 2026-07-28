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
    key={recipe.id}
    id={recipe.id}
    image={recipe.image}
    title={recipe.title}
    rating="4.8"
    time="N/A"
    cuisine={`${recipe.cuisine} • ${recipe.category}`}
  />
))}
      </div>
    </section>
  );
}

export default RecipeGrid;
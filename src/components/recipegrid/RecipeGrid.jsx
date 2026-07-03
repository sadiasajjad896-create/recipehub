import "./RecipeGrid.css";
import RecipeCard from "../recipecard/RecipeCard";

function RecipeGrid({ recipes }) {
  return (
    <section className="recipe-grid" id="recipes">
      <h2>
        {recipes.length > 0 ? "Search Results" : "Featured Recipes"}
      </h2>

      <div className="recipe-container">
        {recipes.length > 0 ? (
          recipes.map((recipe) => (
            <RecipeCard
              key={recipe.idMeal}
              id={recipe.idMeal}
              image={recipe.strMealThumb}
              title={recipe.strMeal}
              rating="4.8"
              time="N/A"
              cuisine={`${recipe.strArea} • ${recipe.strCategory}`}
            />
          ))
        ) : (
          <>
            <RecipeCard
              id="1"
              image="https://www.cubesnjuliennes.com/wp-content/uploads/2020/07/Chicken-Biryani-Recipe.jpg"
              title="Chicken Biryani"
              rating="4.8"
              time="30 mins"
              cuisine="Traditional Pakistani Cuisine"
            />

            <RecipeCard
              id="2"
              image="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800"
              title="Margherita Pizza"
              rating="4.9"
              time="25 mins"
              cuisine="Classic Italian Pizza"
            />

            <RecipeCard
              id="3"
              image="https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800"
              title="Chicken Chow Mein"
              rating="4.7"
              time="20 mins"
              cuisine="Chinese Stir-Fried Noodles"
            />
          </>
        )}
      </div>

      
    </section>
  );
}

export default RecipeGrid;
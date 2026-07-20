import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import RecipeGrid from "../components/recipegrid/RecipeGrid";
import AIRecipe from "../components/AIRecipe/AIRecipe";

import {
  searchRecipes,
  searchByCategory,
  searchByArea,
} from "../services/recipeService";

import { generateRecipe } from "../services/chatservices";

import "./SearchResults.css";

function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query");

  const [recipes, setRecipes] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [aiRecipe, setAiRecipe] = useState("");
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiFinished, setAiFinished] = useState(false);

  useEffect(() => {
    const fetchRecipes = async () => {
      if (!query) return;

      setHasSearched(true);
      setRecipes([]);
      setAiRecipe("");
      setAiFinished(false);

      const cleanQuery = query
        .toLowerCase()
        .replace(/recipe|recipes|food|cuisine|dish|meal/g, "")
        .trim();

      let data = await searchRecipes(cleanQuery);

      // Search by category
      if (!data) {
        data = await searchByCategory(cleanQuery);
      }

      // Search by cuisine/area
      if (!data) {
        data = await searchByArea(cleanQuery);
      }

      // MealDB found recipes
      if (data) {
        setRecipes(data);
        return;
      }

      // Generate AI recipe
      setIsGeneratingAI(true);

      try {
        const aiResult = await generateRecipe(query);

        if (aiResult) {
          setAiRecipe(aiResult);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setIsGeneratingAI(false);
        setAiFinished(true);
      }
    };

    fetchRecipes();
  }, [query]);

  // Loading Screen
  if (isGeneratingAI) {
    return (
      <div className="ai-loading">
        <div className="ai-loading-card">
          <div className="ai-loading-icon">🤖</div>

          <h2>Sage is creating your recipe...</h2>

          <p>
            Sit back and relax.
          </p>

          <p>
            Our AI chef is preparing a delicious recipe just for you.
          </p>

          <div className="loader"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="search-results-page">

      {/* MealDB Recipes */}
      {recipes.length > 0 && (
        <RecipeGrid
          recipes={recipes}
          hasSearched={hasSearched}
          title="Search Results"
        />
      )}

      {/* AI Recipe */}
      {aiRecipe && (
        <AIRecipe recipe={aiRecipe} />
      )}

      {/* Only show if AI really failed */}
      {!recipes.length &&
        !aiRecipe &&
        aiFinished &&
        hasSearched && (
          <div className="search-error">
            <h2>⚠️ Unable to generate recipe</h2>

            <p>
              Something went wrong while generating your recipe.
            </p>

            <p>
              Please try again in a few moments.
            </p>
          </div>
        )}

    </div>
  );
}

export default SearchResults;
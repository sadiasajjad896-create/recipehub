import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import "../styles/LoadMore.css";

import RecipeGrid from "../components/recipegrid/RecipeGrid";
import AIRecipe from "../components/AIRecipe/AIRecipe";

import {
  searchRecipes,
  loadMoreRecipes,
  searchByCategory,
  searchByArea,
} from "../services/recipeService";

import { generateRecipe } from "../services/chatservices";

import "./SearchResults.css";


function SearchResults() {

  const [searchParams] = useSearchParams();

  const query = searchParams.get("query");
  const type = searchParams.get("type");


  const [recipes, setRecipes] = useState([]);
  const [showLoadMore, setShowLoadMore] = useState(false);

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



      let data = [];


      try {


        // CATEGORY SEARCH
        if (type === "category") {

          data = await searchByCategory(cleanQuery);

        }



        // NORMAL SEARCH
        if (!data || data.length === 0) {

          data = await searchRecipes(cleanQuery);

        }



        // AREA SEARCH
        if (!data || data.length === 0) {

          data = await searchByArea(cleanQuery);

        }



        // RECIPES FOUND
        if (data && data.length > 0) {

          setRecipes(data);

          setShowLoadMore(data.length === 3);

          return;

        }



        // AI FALLBACK
        setIsGeneratingAI(true);


        const aiResult = await generateRecipe(query);


        if (aiResult) {

          setAiRecipe(aiResult);

        }



      } catch(error) {

        console.log("Search error:", error);


      } finally {

        setIsGeneratingAI(false);
        setAiFinished(true);

      }

    };


    fetchRecipes();


  }, [query, type]);


const handleLoadMore = async () => {
  try {
    const moreRecipes = await loadMoreRecipes(query);

    const formattedRecipes = moreRecipes.map((recipe) => ({
      id: recipe.idMeal,
      title: recipe.strMeal,
      image: recipe.strMealThumb,
      category: recipe.strCategory,
      cuisine: recipe.strArea,
    }));


    const uniqueRecipes = formattedRecipes.filter(
      (newRecipe) =>
        !recipes.some(
          (oldRecipe) =>
            oldRecipe.title.toLowerCase() === newRecipe.title.toLowerCase()
        )
    );


    setRecipes((prev) => [
      ...prev,
      ...uniqueRecipes,
    ]);


    setShowLoadMore(false);


  } catch (error) {
    console.log("Load more error:", error);
  }
};
  if (isGeneratingAI) {

    return (

      <div className="ai-loading">

        <div className="ai-loading-card">

          <div className="ai-loading-icon">
            🤖
          </div>

          <h2>
            Sage is creating your recipe...
          </h2>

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


      {
        recipes.length > 0 && (

          <RecipeGrid
            recipes={recipes}
            hasSearched={hasSearched}
            title="Search Results"
          />

        )
      }




      {
        showLoadMore && (

          <div className="load-more-container">

            <button
              className="load-more-btn"
              onClick={handleLoadMore}
            >
              Load More
            </button>

          </div>

        )
      }




      {
        aiRecipe && (

          <AIRecipe recipe={aiRecipe}/>

        )
      }




      {
        !recipes.length &&
        !aiRecipe &&
        aiFinished &&
        hasSearched && (

          <div className="search-error">

            <h2>
              ⚠️ Unable to generate recipe
            </h2>

            <p>
              Something went wrong while generating your recipe.
            </p>

          </div>

        )
      }


    </div>

  );

}


export default SearchResults;
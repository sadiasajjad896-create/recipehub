const Recipe = require("../models/Recipe");
const axios = require("axios");

const getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.getAllRecipes();
    res.json(recipes);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

const searchRecipe = async (req, res) => {
  try {
    const { title } = req.query;

    const recipes = await Recipe.searchRecipe(title);

    res.json(recipes);

  } catch (error) {
    console.error(error.stack);
    res.status(500).json({ message: "Server error" });
  }
};

const loadMoreRecipes = async (req, res) => {
  try {
    const { title } = req.query;

    const meals = await Recipe.loadMoreRecipes(title);

    if (!meals) {
      return res.json([]);
    }

    const newRecipes = [];

    for (const meal of meals) {
      await Recipe.saveRecipe(meal);
      newRecipes.push(meal);
    }

    res.json(newRecipes);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const getRecipeById = async (req, res) => {
  try {
    const id = req.params.id;

    // 1. Check database first
    let recipe = await Recipe.getRecipeById(id);

    if (recipe) {
      return res.json(recipe);
    }


    // 2. If not found, get from MealDB
    const response = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );

    const meal = response.data.meals?.[0];


    if (!meal) {
      return res.status(404).json({
        message: "Recipe not found",
      });
    }


    // 3. Convert MealDB format to your frontend format
    recipe = {
      id: meal.idMeal,
      title: meal.strMeal,
      image: meal.strMealThumb,
      category: meal.strCategory,
      cuisine: meal.strArea,
      instructions: meal.strInstructions,
      youtube: meal.strYoutube,
    };


    res.json(recipe);


  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};
const searchByCategory = async (req, res) => {
  try {
    const recipes = await Recipe.searchRecipeByCategory(req.query.name);
    res.json(recipes);

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error",
    });
  }
};

module.exports = {
  getAllRecipes,
  searchRecipe,
  loadMoreRecipes,
  getRecipeById,
  searchByCategory,
};
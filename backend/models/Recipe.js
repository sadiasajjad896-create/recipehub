const db = require("../config/db");
const axios = require("axios");

const getAllRecipes = async () => {
  const result = await db.query(
    "SELECT * FROM recipes ORDER BY id DESC"
  );

  return result.rows;
};

const searchRecipe = async (query) => {
  const result = await db.query(
    `SELECT * FROM recipes
     WHERE LOWER(title) LIKE LOWER($1)
     OR LOWER(category) LIKE LOWER($1)
     OR LOWER(cuisine) LIKE LOWER($1)
     LIMIT 3`,
    [`%${query}%`]
  );

  return result.rows;
};

const loadMoreRecipes = async (query) => {
  const response = await axios.get(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
  );

  return response.data.meals || [];
};

const searchMealDB = async (title) => {
  const response = await axios.get(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${title}`
  );

  return response.data.meals;
};

const saveRecipe = async (meal) => {
  // Prevent duplicate recipes
  const mealId = meal.idMeal || meal.mealdb_id;

const exists = await db.query(
  "SELECT id FROM recipes WHERE mealdb_id = $1",
  [mealId]
);

  if (exists.rows.length > 0) {
    return exists.rows[0];
  }

  const result = await db.query(
    `INSERT INTO recipes
    (mealdb_id, title, image, category, cuisine, instructions, youtube)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING *`,
    [
      meal.idMeal,
      meal.strMeal,
      meal.strMealThumb,
      meal.strCategory,
      meal.strArea,
      meal.strInstructions,
      meal.strYoutube,
    ]
  );

  return result.rows[0];
};

const getRecipeById = async (id) => {
  const result = await db.query(
    "SELECT * FROM recipes WHERE id = $1",
    [id]
  );

  return result.rows[0];
};

const searchRecipeByCategory = async (category) => {
  const result = await db.query(
    `SELECT * FROM recipes
     WHERE LOWER(category) LIKE LOWER($1)
     LIMIT 3`,
    [`%${category}%`]
  );

  return result.rows;
};

module.exports = {
  getAllRecipes,
  searchRecipe,
  loadMoreRecipes,
  searchMealDB,
  saveRecipe,
  getRecipeById,
  searchRecipeByCategory,
};
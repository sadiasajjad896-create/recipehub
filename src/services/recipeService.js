import recipeApi from "../api/recipeApi";

export const searchRecipes = async (query) => {
  const response = await recipeApi.get(`/search.php?s=${query}`);
  return response.data.meals;
};
export const getRecipeById = async (id) => {
  const response = await recipeApi.get(`/lookup.php?i=${id}`);
  return response.data.meals[0];
};

// NEW FUNCTION
export const searchByCategory = async (category) => {
  const response = await recipeApi.get(`/filter.php?c=${category}`);
  return response.data.meals;
};

export const searchByArea = async (area) => {
  const response = await recipeApi.get(`/filter.php?a=${area}`);
  return response.data.meals;
};

export const getFeaturedRecipes = async () => {
  const response = await recipeApi.get("/search.php?s=chicken");
  return response.data.meals.slice(0, 3);
};
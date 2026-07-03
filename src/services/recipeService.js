import recipeApi from "../api/recipeApi";

export const searchRecipes = async (query) => {
  const response = await recipeApi.get(`/search.php?s=${query}`);
  return response.data.meals;
};
export const getRecipeById = async (id) => {
  const response = await recipeApi.get(`/lookup.php?i=${id}`);
  return response.data.meals[0];
};
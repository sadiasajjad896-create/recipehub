import recipeApi from "../api/recipeApi";

export const searchRecipes = async (query) => {
  const response = await recipeApi.get(`/recipes/search?title=${query}`);
  return response.data;
};

export const loadMoreRecipes = async (query) => {
  const response = await recipeApi.get(`/recipes/load-more?title=${query}`);
  return response.data;
};

export const getRecipeById = async (id) => {
  const response = await recipeApi.get(`/recipes/${id}`);
  return response.data;
};

export const searchByCategory = async (category) => {
  const response = await recipeApi.get(`/recipes/category?name=${category}`);
  return response.data;
};

export const searchByArea = async (area) => {
  try {
    const response = await recipeApi.get(`/filter.php?a=${area}`);
    return response.data.meals || [];
  } catch (error) {
    console.log("Area search not found");
    return [];
  }
};

export const getFeaturedRecipes = async () => {
  const response = await recipeApi.get("/recipes/search?title=chicken");
  return response.data.slice(0, 3);
};
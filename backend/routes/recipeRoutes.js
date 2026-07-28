const express = require("express");
const router = express.Router();

const {
  getAllRecipes,
  searchRecipe,
  getRecipeById,
  searchByCategory,
  loadMoreRecipes,
} = require("../controllers/recipeController");

router.get("/search", searchRecipe);
router.get("/load-more", loadMoreRecipes);
router.get("/", getAllRecipes);
router.get("/category", searchByCategory);
router.get("/:id", getRecipeById);

module.exports = router;
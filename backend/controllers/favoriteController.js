const Favorite = require("../models/Favorite");

const addFavorite = async (req, res) => {
  try {
    const { recipeId, recipeName, recipeImage } = req.body;

    const favorite = await Favorite.addFavorite(
      req.user.id,
      recipeId,
      recipeName,
      recipeImage
    );

    res.status(201).json({
      message: "Recipe added to favorites",
      favorite,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.getFavoritesByUserId(req.user.id);

    res.json(favorites);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const removeFavorite = async (req, res) => {
  try {
    await Favorite.removeFavorite(
      req.user.id,
      req.params.recipeId
    );

    res.json({
      message: "Recipe removed from favorites",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

module.exports = {
  addFavorite,
  getFavorites,
   removeFavorite,
};
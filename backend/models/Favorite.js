const db = require("../config/db");

const addFavorite = async (userId, recipeId, recipeName, recipeImage) => {
  // Check if recipe is already in favorites
  const existing = await db.query(
    `SELECT * FROM favorites
     WHERE user_id = $1
     AND recipe_id = $2`,
    [userId, recipeId]
  );

  // Return existing favorite instead of creating duplicate
  if (existing.rows.length > 0) {
    return existing.rows[0];
  }

  // Add new favorite
  const result = await db.query(
    `INSERT INTO favorites (user_id, recipe_id, recipe_name, recipe_image)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [userId, recipeId, recipeName, recipeImage]
  );

  return result.rows[0];
};

const getFavoritesByUserId = async (userId) => {
  const result = await db.query(
    `SELECT * FROM favorites
     WHERE user_id = $1
     ORDER BY id DESC`,
    [userId]
  );

  return result.rows;
};

const removeFavorite = async (userId, recipeId) => {
  await db.query(
    `DELETE FROM favorites
     WHERE user_id = $1
     AND recipe_id = $2`,
    [userId, recipeId]
  );
};

module.exports = {
  addFavorite,
  getFavoritesByUserId,
  removeFavorite,
};
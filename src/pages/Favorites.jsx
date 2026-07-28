import { useEffect, useState } from "react";
import axios from "axios";
import "./Favorites.css";
import { useNavigate } from "react-router-dom";

function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadFavorites = async () => {
      const token = localStorage.getItem("token");

      if (!token) return;

      try {
        const response = await axios.get(
          "http://localhost:5000/api/favorites",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setFavorites(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    loadFavorites();
  }, []);

  return (
    <section className="favorites-page">
      <div className="favorites-container">
        <h1>❤️ My Favorite Recipes</h1>

        <p className="favorites-subtitle">
          All your saved recipes appear here.
        </p>

        <div className="favorites-grid">
          {favorites.length === 0 ? (
            <p>No favorite recipes yet.</p>
          ) : (
            favorites.map((recipe) => (
              <div
                key={recipe.id}
                className="favorite-card"
                onClick={() => navigate(`/recipe/${recipe.recipe_id}`)}
              >
                <img
                  src={recipe.recipe_image}
                  alt={recipe.recipe_name}
                />

                <div className="favorite-content">
                  <h3>{recipe.recipe_name}</h3>

                  <button className="view-btn">
                    View Recipe →
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default Favorites;
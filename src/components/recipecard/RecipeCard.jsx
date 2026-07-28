import { useNavigate } from "react-router-dom";
import { Heart, Star, Clock3 } from "lucide-react";
import { useState } from "react";
import axios from "axios";
import "./RecipeCard.css";
import toast from "react-hot-toast";

function RecipeCard({ id, image, title, rating, time, cuisine }) {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [favorite, setFavorite] = useState(false);

  const handleFavorite = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
  toast.error("Please login first to save recipes 🔒");
  return;

    }

    try {
      setLoading(true);

      if (!favorite) {
        // Add Favorite
        const response = await axios.post(
          "http://localhost:5000/api/favorites",
          {
            recipeId: id,
            recipeName: title,
            recipeImage: image,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setFavorite(true);
        toast.success("Recipe added to favorites ❤️");
        
      } else {
        // Remove Favorite
        const response = await axios.delete(
          `http://localhost:5000/api/favorites/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setFavorite(false);
        toast.success("Recipe removed from favorites");
      }
    } catch (error) {
      console.log(error);
      toast.error(
  error.response?.data?.message ||
  "Something went wrong."
);
      
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="recipe-card">
      <div className="recipe-image">
        <img src={image} alt={title} />

        <button
          className={`favorite-btn ${favorite ? "active" : ""}`}
          onClick={handleFavorite}
          disabled={loading}
          title={favorite ? "Remove Favorite" : "Add Favorite"}
        >
          <Heart
            size={20}
            strokeWidth={2.2}
            fill={favorite ? "#ff6b35" : "none"}
            color={favorite ? "#ff6b35" : "#666"}
          />
        </button>
      </div>

      <div className="recipe-content">
        <div className="recipe-meta">
          <span className="meta-item">
            <Star size={14} fill="currentColor" />
            {rating}
          </span>

          <span className="meta-item">
            <Clock3 size={14} />
            {time}
          </span>
        </div>

        <h3>{title}</h3>

        <p>{cuisine}</p>

        <button
          className="recipe-btn"
          onClick={() => navigate(`/recipe/${id}`)}
        >
          View Recipe
        </button>
      </div>
    </div>
  );
}

export default RecipeCard;
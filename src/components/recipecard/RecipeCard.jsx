import { useNavigate } from "react-router-dom";
import "./RecipeCard.css";

function RecipeCard({ id,image, title, rating, time, cuisine }) {
  const navigate = useNavigate();
  return (
    <div className="recipe-card">

      <div className="recipe-image">
        <img src={image} alt={title} />
      </div>

      <div className="recipe-content">

        <div className="recipe-meta">
        <span className="meta-item">⭐ {rating}</span>
        <span className="meta-item">⏱ {time}</span>
        </div>
        <h3>{title}</h3>

        <p>{cuisine}</p>

        <button
       className="recipe-btn"
       onClick={() => navigate(`/recipe/${id}`)}>
       View Recipe
       </button>
      </div>

    </div>
  );
}

export default RecipeCard;
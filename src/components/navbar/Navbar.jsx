import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
    window.location.reload();
  };

  const handleFoodGame = () => {
  const token = localStorage.getItem("token");

  if (!token) {
    toast.error("Please login first to play Food Game 🎮");
    navigate("/login");
    return;
  }

  navigate("/food-game");
};
  return (
    <nav className="navbar">
      <div className="logo">
        🍽️
        <span>RecipeHub</span>
      </div>

      <ul className="nav-links">
        <li>
          <a className="active" href="#home">
            Home
          </a>
        </li>

        <li>
          <a href="#recipes">
            Recipes
          </a>
        </li>

        <li>
          <a href="#categories">
            Categories
          </a>
        </li>

        <li>
  <button 
    className="game-link"
    onClick={handleFoodGame}
  >
    🎮 Food Game
  </button>
</li>

        <li>
          <Link to="/favorites">
            ❤️ Favorites
          </Link>
        </li>

        <li>
          <a href="#about">
            About
          </a>
        </li>
      </ul>

      <div className="auth-buttons">
        {user ? (
          <>
            <span className="welcome-user">
              👋 {user.name}
            </span>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="login-btn">
              Login
            </Link>

            <Link to="/signup" className="signup-btn">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
import "./Navbar.css";

function Navbar() {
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
          <a href="#about">
            About
          </a>
        </li>
      </ul>

    </nav>
  );
}

export default Navbar;
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        <div className="footer-logo">
          <h2>🍽 RecipeHub</h2>

          <p>
            Discover delicious recipes from every corner of the world and cook with confidence.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#">Home</a>
          <a href="#">Recipes</a>
          <a href="#">Categories</a>
          <a href="#">About</a>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>

          <p>support@recipehub.com</p>
          <p>+92 300 1234567</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 RecipeHub. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;
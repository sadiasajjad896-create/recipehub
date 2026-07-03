import "./Hero.css";
import foodVideo from "../../assets/videos/food.mp4";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-tag">🍽️ Discover Amazing Recipes</p>

        <h1>
          Find Your <span>Favorite Recipe</span>
        </h1>

        <p className="hero-description">
          Search thousands of delicious recipes from around the world and cook
          something amazing today.
        </p>

        <a href="#categories" className="hero-btn">
    Explore Recipes
</a>
      </div>

     <div className="hero-video">
  <video
    autoPlay
    loop
    muted
    playsInline
  >
    <source src={foodVideo} type="video/mp4" />
    Your browser does not support the video tag.
  </video>
</div>
    </section>
  );
}

export default Hero;
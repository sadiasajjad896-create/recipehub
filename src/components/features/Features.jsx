import "./Features.css";

function Features() {
  return (
    <section className="features" id="about">

      <h2>Why Choose RecipeHub?</h2>

      <p className="features-subtitle">
        Everything you need to discover, cook, and enjoy delicious meals.
      </p>

      <div className="features-container">

        <div className="feature-card">
          <div className="feature-icon">🍽️</div>
          <h3>1000+ Recipes</h3>
          <p>
            Explore thousands of delicious recipes from different cuisines around the world.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">⚡</div>
          <h3>Fast Search</h3>
          <p>
            Instantly find recipes by ingredients, cuisine, or meal type in seconds.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">👨‍🍳</div>
          <h3>Easy Cooking</h3>
          <p>
            Follow simple step-by-step instructions that make cooking enjoyable.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Features;
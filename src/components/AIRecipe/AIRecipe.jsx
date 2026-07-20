import "./AIRecipe.css";
import ReactMarkdown from "react-markdown";

function AIRecipe({ recipe }) {
  if (!recipe) return null;

  return (
    <section className="ai-recipe">
      <div className="ai-recipe-container">

        <div className="ai-badge">
          🤖 AI Generated Recipe
        </div>

        <div className="ai-content">
          <ReactMarkdown>{recipe}</ReactMarkdown>
        </div>

      </div>
    </section>
  );
}

export default AIRecipe;
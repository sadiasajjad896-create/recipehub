import { useState } from "react";
import "./SearchBar.css";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (query.trim() !== "") {
      onSearch(query);
    }
  };

  return (
    <section className="search-section">
      <div className="search-container">

        <h2>Find Your Next Meal 🍽️</h2>

        <p>
          Search from thousands of recipes by name, ingredient, or cuisine.
        </p>

        <div className="search-box">
            <input
  type="text"
  placeholder="Search recipes..."
  value={query}
  onChange={(e) => setQuery(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  }}
/>


          <button onClick={handleSearch}>
            Search
          </button>
        </div>

        <div className="popular-tags">
          <span onClick={() => onSearch("Chicken")}>🔥 Chicken</span>
          <span onClick={() => onSearch("Pizza")}>🍕 Pizza</span>
          <span onClick={() => onSearch("Salad")}>🥗 Salad</span>
          <span onClick={() => onSearch("Dessert")}>🍰 Dessert</span>
          <span onClick={() => onSearch("Pasta")}>🍜 Pasta</span>
        </div>

      </div>
    </section>
  );
}

export default SearchBar;
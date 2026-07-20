import { useState } from "react";
import "./SearchBar.css";
import { useNavigate } from "react-router-dom";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
  if (!query.trim()) return;

  navigate(`/search?query=${encodeURIComponent(query)}`);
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

        

      </div>
    </section>
  );
}

export default SearchBar;
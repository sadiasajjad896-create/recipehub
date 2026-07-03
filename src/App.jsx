import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";
import SearchBar from "./components/searchbar/SearchBar";
import Categories from "./components/categories/Categories";
import RecipeGrid from "./components/recipegrid/RecipeGrid";
import Features from "./components/features/Features";
import Footer from "./components/footer/Footer";

import RecipeDetails from "./pages/RecipeDetails";

import { searchRecipes } from "./services/recipeService";

function App() {
  const [recipes, setRecipes] = useState([]);

  const handleSearch = async (query) => {
    try {
      const data = await searchRecipes(query);

      if (data) {
  setRecipes(data);
} else {
  setRecipes([]);
}

setTimeout(() => {
  document
    .getElementById("recipes")
    ?.scrollIntoView({
      behavior: "smooth",
    });
}, 100);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Navbar />
            <Hero />
            <SearchBar onSearch={handleSearch} />
            <Categories onCategoryClick={handleSearch} />
            <RecipeGrid recipes={recipes} />
            <Features />
            <Footer />
          </>
        }
      />

      <Route
        path="/recipe/:id"
        element={<RecipeDetails />}
      />
    </Routes>
  );
}

export default App;
import Signup from "./pages/Signup";
import Login from "./pages/Login";

import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";
import SearchBar from "./components/searchbar/SearchBar";
import Categories from "./components/categories/Categories";
import RecipeGrid from "./components/recipegrid/RecipeGrid";
import Features from "./components/features/Features";
import Footer from "./components/footer/Footer";
import ChatBot from "./components/chatbot/chatbot";
import ContactPage from "./pages/ContactPage";
import RecipeDetails from "./pages/RecipeDetails";
import SearchResults from "./pages/SearchResults";
import Favorites from "./pages/Favorites";
import FoodGamePage from "./pages/FoodGamePage";

import { getFeaturedRecipes } from "./services/recipeService";

function App() {
  const [featuredRecipes, setFeaturedRecipes] = useState([]);

  useEffect(() => {
    const loadFeaturedRecipes = async () => {
      try {
        const data = await getFeaturedRecipes();

        if (data) {
          setFeaturedRecipes(data);
        }
      } catch (error) {
        console.error(error);
      }
    };

    loadFeaturedRecipes();
  }, []);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Navbar />
            <Hero />
            <SearchBar />
            <Categories />
            
            <RecipeGrid
            recipes={featuredRecipes}
            title="Featured Recipes"
            />
           <Features />
            
            <Footer />
            <ChatBot />
          </>
        }
      />

      <Route
        path="/search"
        element={<SearchResults />}
      />

      <Route
        path="/recipe/:id"
        element={<RecipeDetails />}
      />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/favorites" element={<Favorites />} />
      <Route path="/food-game" element={<FoodGamePage />} />

      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App;
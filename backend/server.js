const verifyToken = require("./middleware/authMiddleware");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const favoriteRoutes = require("./routes/favoriteRoutes");
const recipeRoutes = require("./routes/recipeRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/recipes", recipeRoutes);

app.get("/", (req, res) => {
    res.send("Recipe Hub Backend Running 🚀");
});

app.get("/test-db", async (req, res) => {
    try {
        const result = await db.query("SELECT NOW()");
        res.json(result.rows);
    } catch (error) {
        console.log(error);
        res.status(500).send("Database connection failed");
    }
});
app.get("/profile", verifyToken, (req, res) => {
    res.json({
        message: "Welcome to your profile!",
        user: req.user
    });
});
console.log("Auth routes loaded");
console.log("Favorite routes loaded");

const PORT = 5000;
app.get("/api/test", (req, res) => {
  res.send("API is working");
});
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
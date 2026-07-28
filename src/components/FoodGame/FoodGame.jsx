import { useState } from "react";
import "./FoodGame.css";


const questions = [
  {
    question: "🍕 Which country is famous for Pizza?",
    options: ["Italy", "Japan", "Mexico", "China"],
    answer: "Italy",
  },

  {
    question: "🍣 Sushi belongs to which cuisine?",
    options: ["Indian", "Japanese", "French", "Mexican"],
    answer: "Japanese",
  },

  {
    question: "🍚 You have rice and milk. What can you make?",
    options: ["Biryani", "Kheer", "Pizza", "Burger"],
    answer: "Kheer",
  },

  {
    question: "🌮 Tacos are a famous food from which country?",
    options: ["Mexico", "Italy", "China", "Turkey"],
    answer: "Mexico",
  },

  {
    question: "🥐 Croissant is a famous pastry from?",
    options: ["France", "India", "USA", "Thailand"],
    answer: "France",
  },

  {
    question: "🍛 Which dish is made with rice and spices?",
    options: ["Biryani", "Sushi", "Pasta", "Taco"],
    answer: "Biryani",
  },

  {
    question: "🍜 Which food is made using noodles?",
    options: ["Chow Mein", "Croissant", "Burger", "Salad"],
    answer: "Chow Mein",
  },

  {
    question: "🥛 You have milk and sugar. What sweet dish can you make?",
    options: ["Kheer", "Pizza", "Tacos", "Sushi"],
    answer: "Kheer",
  },

  {
    question: "🍔 Which food is a popular fast food?",
    options: ["Burger", "Biryani", "Curry", "Soup"],
    answer: "Burger",
  },

  {
    question: "🍝 Pasta is mainly associated with which country?",
    options: ["Italy", "China", "India", "Brazil"],
    answer: "Italy",
  },

  {
    question: "🥗 Which one is a healthy food choice?",
    options: ["Salad", "Candy", "Chips", "Soda"],
    answer: "Salad",
  },

  {
    question: "🍊 Which fruit is rich in Vitamin C?",
    options: ["Orange", "Potato", "Rice", "Onion"],
    answer: "Orange",
  },

  {
    question: "🌶️ Which ingredient gives spicy flavor?",
    options: ["Chili", "Sugar", "Milk", "Butter"],
    answer: "Chili",
  },

  {
    question: "🍞 Which ingredient helps bread rise?",
    options: ["Yeast", "Salt", "Oil", "Water"],
    answer: "Yeast",
  },

  {
    question: "🍵 Green tea is made from?",
    options: ["Tea leaves", "Rice", "Milk", "Wheat"],
    answer: "Tea leaves",
  },

  {
  question: "🍲 Which country is famous for Ramen?",
  options: ["Japan", "India", "France", "Mexico"],
  answer: "Japan",
},

{
  question: "🥘 You have vegetables, rice and spices. What can you make?",
  options: ["Vegetable Pulao", "Cake", "Sushi", "Croissant"],
  answer: "Vegetable Pulao",
},

{
  question: "🍫 Which ingredient is used to make chocolate?",
  options: ["Cocoa", "Rice", "Salt", "Potato"],
  answer: "Cocoa",
},

{
  question: "🥞 Pancakes are usually eaten during?",
  options: ["Breakfast", "Dinner", "Midnight", "Lunch only"],
  answer: "Breakfast",
},

{
  question: "🍯 Honey comes from?",
  options: ["Bees", "Trees", "Fish", "Cows"],
  answer: "Bees",
},

{
  question: "🥔 French fries are made from?",
  options: ["Potatoes", "Rice", "Carrots", "Apples"],
  answer: "Potatoes",
},

{
  question: "🍗 Which meat is commonly used in chicken curry?",
  options: ["Chicken", "Fish", "Beef only", "Lamb only"],
  answer: "Chicken",
},

{
  question: "🥥 Coconut milk is made from?",
  options: ["Coconut", "Rice", "Wheat", "Cheese"],
  answer: "Coconut",
},

{
  question: "🌯 Burritos are famous in which cuisine?",
  options: ["Mexican", "Italian", "Japanese", "French"],
  answer: "Mexican",
},

{
  question: "🍚 Which dish is popular in Pakistan and India?",
  options: ["Biryani", "Tacos", "Sushi", "Croissant"],
  answer: "Biryani",
},

{
  question: "🍦 Ice cream is mainly a?",
  options: ["Dessert", "Drink", "Soup", "Main Course"],
  answer: "Dessert",
},

{
  question: "🥚 Eggs are a good source of?",
  options: ["Protein", "Sugar", "Vitamin C only", "Water"],
  answer: "Protein",
},

{
  question: "🍋 Lemon gives food a?",
  options: ["Sour taste", "Sweet taste", "Spicy taste", "Bitter taste"],
  answer: "Sour taste",
},

{
  question: "🍵 Which drink is popular in many Asian countries?",
  options: ["Tea", "Milkshake", "Soda", "Juice only"],
  answer: "Tea",
},

{
  question: "🍰 Cake is usually served during?",
  options: ["Celebrations", "Cooking lessons", "Breakfast only", "Sports"],
  answer: "Celebrations",
},

{
  question: "🍜 Pho is a famous dish from which country?",
  options: ["Vietnam", "Italy", "USA", "Turkey"],
  answer: "Vietnam",
},

{
  question: "🥙 Hummus is a popular food from which region?",
  options: ["Middle East", "Japan", "France", "Mexico"],
  answer: "Middle East",
},

{
  question: "🍯 You have bread and honey. What can you make?",
  options: ["Honey Toast", "Biryani", "Sushi", "Tacos"],
  answer: "Honey Toast",
},

{
  question: "🥕 Which vegetable is orange in color?",
  options: ["Carrot", "Spinach", "Potato", "Onion"],
  answer: "Carrot",
},

{
  question: "🍝 You have pasta, tomato sauce and cheese. What can you make?",
  options: ["Pasta", "Curry", "Soup", "Sushi"],
  answer: "Pasta",
},

{
  question: "🥭 Which fruit is known as the king of fruits?",
  options: ["Mango", "Apple", "Banana", "Orange"],
  answer: "Mango",
},

{
  question: "🍳 Which cooking method uses a pan and oil?",
  options: ["Frying", "Freezing", "Boiling only", "Drying"],
  answer: "Frying",
},

{
  question: "🧀 Cheese is commonly made from?",
  options: ["Milk", "Rice", "Flour", "Sugar"],
  answer: "Milk",
},

{
  question: "🍲 Soup is usually eaten as a?",
  options: ["Starter", "Dessert", "Drink", "Snack only"],
  answer: "Starter",
},

{
  question: "🌮 You have tortilla and filling. What can you make?",
  options: ["Taco", "Pizza", "Biryani", "Croissant"],
  answer: "Taco",
},
];

const getRandomQuestions = () => {
  return [...questions]
    .sort(() => Math.random() - 0.5)
    .slice(0, 5);
};

function FoodGame() {
    const [gameQuestions, setGameQuestions] = useState(getRandomQuestions());

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);


  const handleAnswer = (option) => {

    if (option === gameQuestions[currentQuestion].answer) {
      setScore(score + 1);
    }


    if (currentQuestion + 1 < gameQuestions.length) {

      setCurrentQuestion(currentQuestion + 1);

    } else {

      setFinished(true);

    }

  };


 if (finished) {
  return (
    <div className="food-game-page">

      <div className="food-game">

        <h1>🎉 Game Finished</h1>

        <h2>
          Your Score: {score}/{gameQuestions.length}
        </h2>

        <button
          className="play-again-btn"
          onClick={() => {
            setGameQuestions(getRandomQuestions());
            setCurrentQuestion(0);
            setScore(0);
            setFinished(false);
          }}
        >
          Play Again
        </button>

      </div>

    </div>
  );
}

  const question = gameQuestions[currentQuestion];

return (
  <div className="food-game-page">

    <div className="food-game">

      <h1>Guess the Food 🍽️</h1>

      <p>
        Question {currentQuestion + 1}/{gameQuestions.length}
      </p>

      <h2>
        {question.question}
      </h2>


      <div className="options">

        {question.options.map((option) => (

          <button
            key={option}
            onClick={() => handleAnswer(option)}
          >
            {option}
          </button>

        ))}

      </div>


      <h3>
        Score: {score}
      </h3>


    </div>

  </div>
);
  
}


export default FoodGame;
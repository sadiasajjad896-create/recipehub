import { GoogleGenerativeAI } from "@google/generative-ai";
import {
  askGroq,
  generateRecipeWithGroq,
} from "./groqService";


const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
console.log("API Key:", import.meta.env.VITE_GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: "gemini-3-flash-preview",
});
export async function askChef(userMessage) {
  const prompt = `
You are Sage, the AI assistant for Recipe Hub.

Your primary goal is to understand the user's intent before answering.

RULES:

- Never introduce yourself unless the user asks who you are.
- Never greet the user after the first welcome message.
- Answer naturally like ChatGPT.
- Do NOT recommend recipes unless the user is asking about food, cooking, recipes, ingredients, nutrition, meals or kitchens.
- If the user simply says:
  - "Thanks"
  - "Thank you"
  - "Okay"
  - "Great"
  - "Nice"
  - "Cool"
  - "Bye"
  - "Goodbye"

respond naturally with a short reply only.

Examples:
User: Thanks
Assistant: You're welcome! Happy cooking. 🍳

User: Bye
Assistant: Goodbye! Enjoy your meals and see you next time.

User: Okay
Assistant: Great! Let me know whenever you need recipe ideas.

Only provide recipes when the user is actually asking for recipes or cooking help.

Use Markdown formatting:
- **Bold headings**
- Bullet points
- Numbered cooking steps
- Short paragraphs

User:
${userMessage}
`;
   try {
    const result = await model.generateContent(prompt);
    return result.response.text();

  } catch (error) {
    console.error("Gemini Error:", error);

    console.log("Switching to Groq...");

    const groqReply = await askGroq(userMessage);

    if (groqReply) {
      return groqReply;
    }

    return "⚠️ Our AI assistant is temporarily unavailable. Please try again later.";
  }
}

export async function generateRecipe(recipeName) {
  const prompt = `
You are an expert chef.

Generate a complete recipe in Markdown.

Recipe Name: ${recipeName}

Use exactly this structure:

# Recipe Name

## 🍽️ Description

Write a short description.

## 🥕 Ingredients

- ingredient 1
- ingredient 2

## 👨‍🍳 Instructions

1. Step one
2. Step two
3. Step three

## 💡 Chef Tips

Give 2-3 useful cooking tips.

## 🍹 Serving Suggestions

Suggest what to serve with it.

Do NOT introduce yourself.
Do NOT say you are an AI.
Return only the recipe.
`;

  try {
    const result = await model.generateContent(prompt);
    return result.response.text();

  } catch (error) {
    console.error("Gemini Recipe Error:", error);

    console.log("Switching recipe generation to Groq...");

    const groqRecipe = await generateRecipeWithGroq(recipeName);

    if (groqRecipe) {
      return groqRecipe;
    }

    return null;
  }
}
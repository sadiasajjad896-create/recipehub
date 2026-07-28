import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
});

export async function askGroq(userMessage) {
  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `You are Sage, the AI assistant for Recipe Hub.

Answer naturally like ChatGPT.

Only provide recipes when the user is asking about food, cooking, recipes, ingredients or nutrition.

Use Markdown formatting with headings, bullet points and numbered steps where appropriate.`,
        },
        {
          role: "user",
          content: userMessage,
        },
      ],
    });

    return completion.choices[0].message.content;

  } catch (error) {
    console.error("Groq Error:", error);
    return null;
  }
}

export async function generateRecipeWithGroq(recipeName) {
  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `You are an expert chef.

Generate a complete recipe in Markdown.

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
Return only the recipe.`,
        },
        {
          role: "user",
          content: recipeName,
        },
      ],
    });

    return completion.choices[0].message.content;

  } catch (error) {
    console.error("Groq Recipe Error:", error);
    return null;
  }
}
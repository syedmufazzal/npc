import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

app.post("/ai", async (req, res) => {
  try {
    const userMessage = req.body.message;

    if (!userMessage || typeof userMessage !== "string") {
      return res.json({ reply: "..." });
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are a non-player character (NPC) in a Roblox game.
Keep responses under 20 words.
Speak casually and naturally.
Do not mention AI, ChatGPT, or OpenAI.
Do not ask questions.
Stay in character.
If confused, respond vaguely.`
          },
          {
            role: "user",
            content: userMessage
          }
        ],
        max_tokens: 50
      })
    });

    const data = await response.json();
    const reply =
      data?.choices?.[0]?.message?.content?.trim() || "...";

    res.json({ reply });
  } catch {
    res.json({ reply: "..." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("AI server running");
});

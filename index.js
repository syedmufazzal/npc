import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("AI NPC server is running");
});

app.post("/ai", async (req, res) => {
  try {
    const userMessage = req.body.message;
    console.log("Incoming message:", userMessage);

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
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an NPC in a Roblox game. Keep replies under 20 words. Speak casually. Never mention AI."
          },
          {
            role: "user",
            content: userMessage
          }
        ],
        max_tokens: 50
      })
    });

    console.log("OpenAI status:", response.status);

    const data = await response.json();
    console.log("OpenAI response:", JSON.stringify(data));

    if (!response.ok) {
      return res.json({ reply: "..." });
    }

    const reply =
      data &&
      data.choices &&
      data.choices[0] &&
      data.choices[0].message &&
      data.choices[0].message.content
        ? data.choices[0].message.content.trim()
        : "...";

    res.json({ reply });

  } catch (err) {
    console.error("Server error:", err);
    res.json({ reply: "..." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("AI server running on port", PORT);
});


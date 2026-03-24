const axios = require("axios");
const Prompt = require("../Model/Prompt.js");

exports.askAI = async (req, res) => {
  try {
    const { prompt } = req.body;

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-3.5-turbo",
        messages: [
          { role: "user", content: prompt }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:3000",
          "X-Title": "MERN AI App"
        }
      }
    );

    const aiText = response.data.choices[0].message.content;

    res.json({ result: aiText });

  } catch (error) {
    console.log("REAL ERROR:", error.response?.data || error.message);

    res.status(500).json({
      error: error.response?.data || error.message
    });
  }
};

exports.savePrompt = async (req, res) => {
  try {
    const { prompt, response } = req.body;

    const data = new Prompt({ prompt, response });
    await data.save();

    res.json({ message: "Saved successfully" });
  } catch (error) {
    res.status(500).json({ error: "Save failed" });
  }
};
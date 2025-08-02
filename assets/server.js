const express = require('express');
const bodyParser = require('body-parser');
const { Configuration, OpenAIApi } = require("openai");

const app = express();
app.use(bodyParser.json());

const configuration = new Configuration({
  apiKey: "YOUR_OPENAI_API_KEY"
});
const openai = new OpenAIApi(configuration);

app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  const completion = await openai.createChatCompletion({
    model: "gpt-3.5-turbo",
    messages: [{ role: "user", content: userMessage }],
  });

  const reply = completion.data.choices[0].message.content;
  res.json({ reply });
});

app.listen(3000, () => console.log("ChatGPT API server running on http://localhost:3000"));

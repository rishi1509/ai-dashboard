const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// Paste your OpenRouter API key (starts with sk-or-v1-...)
const OPENROUTER_API_KEY = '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';

app.post('/ask', async (req, res) => {
  const userMessage = req.body.message;

  try {
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        // ✅ Use this confirmed-working model name
        model: 'mistralai/mistral-7b-instruct',
        messages: [{ role: 'user', content: userMessage }]
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
          'HTTP-Referer': 'http://localhost:3000',
          'X-Title': 'ai-dashboard',
          'Content-Type': 'application/json'
        }
      }
    );

    const reply = response.data.choices[0].message.content;
    res.json({ reply });
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
    res.status(500).json({ error: 'OpenRouter API error.' });
  }
});

app.listen(PORT, () => {
  console.log(`🧠 AI Backend running at http://localhost:${PORT}`);
});

const express = require('express');
const { Ollama } = require('ollama');   
const path = require('path');

const app = express();
const ollama = new Ollama();            
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/chat', async (req, res) => {
  try {
    const message = req.body.message;

    if (!message) {
      return res.json({ reply: 'No message received' });
    }

    const response = await ollama.chat({
      model: 'llama3.2:latest',   
      stream: false,
      messages: [
        { role: 'user', content: message }
      ]
    });

    res.json({
      reply: response.message.content
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ reply: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

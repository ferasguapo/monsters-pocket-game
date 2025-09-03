import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

// Use PRIMARY_HF_KEY then FALLBACK_HF_KEY from env
function getKey() {
  if (process.env.PRIMARY_HF_KEY) return process.env.PRIMARY_HF_KEY;
  if (process.env.FALLBACK_HF_KEY) return process.env.FALLBACK_HF_KEY;
  return null;
}

app.post('/generate', async (req, res) => {
  const key = getKey();
  if (!key) return res.status(500).json({ error: 'No Hugging Face key configured' });
  const prompt = req.body.prompt || 'Hello';
  try {
    const r = await fetch('https://api-inference.huggingface.co/models/gpt2', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ inputs: prompt, parameters: { max_new_tokens: 200 } })
    });
    const data = await r.text();
    res.json({ raw: data });
  } catch (e) {
    res.status(500).json({ error: String(e) });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('AI service listening on', PORT));

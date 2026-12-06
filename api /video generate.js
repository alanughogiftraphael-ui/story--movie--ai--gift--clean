export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const KEY = process.env.MAGIC_HOUR_API_KEY;
  if (!KEY) return res.status(400).json({ error: 'MAGIC_HOUR_API_KEY missing' });
  const { prompt } = req.body;
  const r = await fetch('https://api.magichour.ai/v1/ai-video-generator', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'StoryMovie Scene', style: { prompt } })
  });
  const data = await r.json();
  res.json({ jobId: data.id, status: data.status });
}

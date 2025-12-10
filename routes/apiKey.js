const express = require('express');
const router = express.Router();

router.get('/check', (req, res) => {
  const key = req.headers['x-api-key'] || req.query.api_key;
  if (key && key === process.env.APP_API_KEY) return res.json({ ok: true });
  return res.status(401).json({ error: 'Invalid or missing API key' });
});

module.exports = router;

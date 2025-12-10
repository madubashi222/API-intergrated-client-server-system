// utils/middleware.js

function ensureApiKey(req, res, next) {
  const key = req.headers['x-api-key'] || req.query.api_key;
  if (key && key === process.env.APP_API_KEY) return next();
  return res.status(401).json({ error: 'Invalid API key' });
}

function ensureAuthenticated(req, res, next) {
  if (req.isAuthenticated && req.isAuthenticated()) return next();
  return res.status(401).json({ error: 'Not authenticated' });
}

module.exports = { ensureApiKey, ensureAuthenticated };

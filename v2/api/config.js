module.exports = function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).end();
  const url = process.env.SUPABASE_URL || '';
  const key = process.env.SUPABASE_PUBLISHABLE_KEY || '';
  res.setHeader('Cache-Control', 'no-store');
  if (!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(url) || !key.startsWith('sb_publishable_')) {
    return res.status(503).json({error: 'Public client configuration unavailable'});
  }
  return res.status(200).json({url, key});
};

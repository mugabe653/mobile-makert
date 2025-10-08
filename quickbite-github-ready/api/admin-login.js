module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');
  const { email, password } = req.body || {};
  const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@quickbite.co';
  const ADMIN_PASS = process.env.ADMIN_PASS || 'QuickBite123!';
  if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
    // Very simple token (not secure) - replace with JWT or proper auth in production
    const token = Buffer.from(`${email}:${Date.now()}`).toString('base64');
    return res.json({ ok: true, token });
  }
  return res.status(401).json({ ok: false, error: 'Invalid credentials' });
};

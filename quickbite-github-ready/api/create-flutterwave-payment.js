const fetch = require('node-fetch');
const { db, admin } = require('./firebaseAdmin');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');
  try {
    const { tx_ref, amount, currency, redirect_url, customer, items } = req.body;
    const payload = {
      tx_ref,
      amount: amount.toString(),
      currency: currency || 'UGX',
      redirect_url: redirect_url || (req.headers.origin + '/?flutterwave_success=true'),
      customer: customer || { email: 'customer@example.com', phonenumber: 'N/A', name: 'Guest' },
      meta: { integration: 'quickbite' },
    };
    const resp = await fetch('https://api.flutterwave.com/v3/payments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.FLUTTERWAVE_SECRET_KEY}`,
      },
      body: JSON.stringify(payload),
    });
    const data = await resp.json();
    if (data.status === 'success' && data.data && data.data.link) {
      // save provisional order
      if (db) {
        try {
          const orderRef = db.collection('orders').doc(tx_ref);
          await orderRef.set({ items, customer, status: 'pending', createdAt: admin.firestore.FieldValue.serverTimestamp() });
        } catch (err) {
          console.error('Error saving FW order', err);
        }
      }
      return res.json({ url: data.data.link });
    }
    res.status(500).json({ error: data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

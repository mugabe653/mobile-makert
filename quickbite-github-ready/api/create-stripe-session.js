const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY || '');
const { db, admin } = require('./firebaseAdmin');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');
  try {
    const { items, success_url, cancel_url, customer } = req.body;
    const line_items = items.map(it => ({
      price_data: {
        currency: 'usd',
        product_data: { name: it.name },
        unit_amount: Math.round(it.price * 100),
      },
      quantity: it.qty,
    }));
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items,
      mode: 'payment',
      success_url: success_url || (req.headers.origin + '/?success=true'),
      cancel_url: cancel_url || (req.headers.origin + '/?canceled=true'),
      client_reference_id: customer && customer.email ? customer.email : undefined,
      metadata: { integration: 'quickbite' }
    });

    // Write provisional order to Firestore
    if (db) {
      try {
        const orderRef = db.collection('orders').doc(session.id);
        await orderRef.set({ items, customer, status: 'pending', createdAt: admin.firestore.FieldValue.serverTimestamp() });
      } catch (err) {
        console.error('Error writing provisional order', err);
      }
    }

    res.json({ url: session.url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

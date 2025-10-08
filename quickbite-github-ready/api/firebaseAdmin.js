const admin = require('firebase-admin');

let app;
if (!admin.apps.length) {
  // Initialize with service account key provided in env var FIREBASE_SERVICE_ACCOUNT (JSON string)
  const svc = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!svc) {
    console.warn('FIREBASE_SERVICE_ACCOUNT not set - firestore writes will fail in serverless functions');
  } else {
    const cred = JSON.parse(svc);
    admin.initializeApp({ credential: admin.credential.cert(cred) });
  }
}

const db = admin.firestore ? admin.firestore() : null;
module.exports = { admin, db };

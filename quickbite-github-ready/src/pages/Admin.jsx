import React, { useState, useEffect } from 'react';
import { auth, db } from '../firebaseClient';
import { signInWithEmailAndPassword, onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, getDocs, setDoc, doc, updateDoc } from 'firebase/firestore';

function Admin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        // load products from Firestore collection 'products'
        setLoading(true);
        try {
          const snap = await getDocs(collection(db, 'products'));
          const list = [];
          snap.forEach(d => list.push({ id: d.id, ...d.data() }));
          setProducts(list);
        } catch (err) {
          console.error('Error loading products', err);
          // fallback to localStorage if firestore not configured
          const saved = localStorage.getItem('qb_products');
          if (saved) setProducts(JSON.parse(saved));
        } finally {
          setLoading(false);
        }
      }
    });
    return () => unsubscribe();
  }, []);

  async function login(e) {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setEmail(''); setPassword('');
      alert('Logged in (Firebase)');
    } catch (err) {
      console.error(err);
      alert('Login failed: ' + err.message);
    }
  }

  async function logout() {
    await signOut(auth);
    setUser(null);
  }

  async function saveToFirestore() {
    if (!user) { alert('Not logged in'); return; }
    try {
      // Save each product document under collection 'products' with id = product.id
      for (const p of products) {
        const ref = doc(db, 'products', p.id);
        await setDoc(ref, { name: p.name, price: Number(p.price), category: p.category, description: p.description });
      }
      alert('Products saved to Firestore');
    } catch (err) {
      console.error('Save error', err);
      alert('Error saving to Firestore: ' + err.message);
    }
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto bg-white p-6 rounded">
        <h3 className="text-lg font-semibold mb-4">Admin login (Firebase)</h3>
        <form onSubmit={login} className="space-y-3">
          <input required placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-2 border rounded" />
          <input required type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full p-2 border rounded" />
          <div className="flex gap-2">
            <button className="px-3 py-2 rounded bg-green-600 text-white">Login</button>
          </div>
        </form>
        <div className="text-xs text-gray-500 mt-3">Use Firebase email/password auth. Create an admin user in your Firebase console.</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Product manager (Firebase)</h3>
        <div>
          <button onClick={logout} className="px-3 py-1 rounded border">Logout</button>
        </div>
      </div>

      {loading ? <div className="p-4">Loading products...</div> : (
      <div className="space-y-3 mt-4">
        {products.map((p, idx) => (
          <div key={p.id} className="p-3 border rounded flex items-start gap-3">
            <div className="flex-1">
              <input className="w-full p-2 border rounded mb-2" value={p.name} onChange={e=>{ const next = [...products]; next[idx].name = e.target.value; setProducts(next); }} />
              <input className="w-full p-2 border rounded mb-2" value={p.category} onChange={e=>{ const next = [...products]; next[idx].category = e.target.value; setProducts(next); }} />
              <textarea className="w-full p-2 border rounded" value={p.description} onChange={e=>{ const next = [...products]; next[idx].description = e.target.value; setProducts(next); }} />
            </div>
            <div className="w-40">
              <input className="w-full p-2 border rounded mb-2" value={p.price} onChange={e=>{ const next = [...products]; next[idx].price = Number(e.target.value); setProducts(next); }} />
              <button className="w-full px-3 py-2 rounded bg-red-500 text-white" onClick={()=>{ setProducts(products.filter((x,i)=>i!==idx)); }}>Delete</button>
            </div>
          </div>
        ))}
        <div className="p-3 border rounded">
          <h4 className="font-semibold mb-2">Add product</h4>
          <AddProduct products={products} setProducts={setProducts} />
        </div>
        <div className="flex gap-2 mt-4">
          <button className="px-3 py-2 rounded bg-green-600 text-white" onClick={saveToFirestore}>Save products to Firestore</button>
          <button className="px-3 py-2 rounded border" onClick={()=>{ localStorage.setItem('qb_products', JSON.stringify(products)); alert('Saved locally'); }}>Save locally</button>
        </div>
      </div>
      )}
    </div>
  );
}

function AddProduct({products,setProducts}) {
  const [id,setId]=useState('');
  const [name,setName]=useState('');
  const [category,setCategory]=useState('');
  const [price,setPrice]=useState(0);
  const [desc,setDesc]=useState('');
  function add(){ 
    const p = { id: id||('p'+Date.now()), name, category, price: Number(price), description: desc };
    setProducts([...products, p]);
    setId(''); setName(''); setCategory(''); setPrice(0); setDesc('');
  }
  return (
    <div className="space-y-2">
      <input placeholder="id (optional)" className="w-full p-2 border rounded" value={id} onChange={e=>setId(e.target.value)} />
      <input placeholder="name" className="w-full p-2 border rounded" value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder="category" className="w-full p-2 border rounded" value={category} onChange={e=>setCategory(e.target.value)} />
      <input placeholder="price" type="number" className="w-full p-2 border rounded" value={price} onChange={e=>setPrice(e.target.value)} />
      <textarea placeholder="description" className="w-full p-2 border rounded" value={desc} onChange={e=>setDesc(e.target.value)} />
      <div><button onClick={add} className="px-3 py-2 rounded bg-blue-600 text-white">Add product</button></div>
    </div>
  );
}

export default Admin;

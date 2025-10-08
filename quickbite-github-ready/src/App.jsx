import AdminPage from './pages/Admin';
import React, { useState, useEffect } from "react";

const LOGO = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-2">
    <rect width="24" height="24" rx="6" fill="#16A34A" />
    <path d="M7 12c1.333-2 4-4 7-2" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="8.5" cy="9.5" r="0.9" fill="#fff" />
    <circle cx="14.5" cy="12" r="0.9" fill="#fff" />
  </svg>
);

const PRODUCTS = [
  { id: "cereals-beans", name: "Beans (Cereals)", price: 3.5, category: "Cereals", description: "High-quality dry beans." },
  { id: "cereals-cowpeas", name: "Cowpeas", price: 3.0, category: "Cereals", description: "Nutritious cowpeas." },
  { id: "groundnuts", name: "Groundnuts", price: 2.8, category: "Nuts", description: "Roasted groundnuts." },
  { id: "flour-maize", name: "Maize Flour", price: 1.5, category: "Flour", description: "Fine maize flour per kg." },
  { id: "flour-rice", name: "Rice Flour", price: 1.8, category: "Flour", description: "High-quality rice flour." },
  { id: "flour-wheat", name: "Wheat Flour", price: 1.6, category: "Flour", description: "Whole wheat flour." },
  { id: "rice-super", name: "Rice - Super", price: 4.0, category: "Rice", description: "Premium Super rice." },
  { id: "rice-basmati", name: "Rice - Basmati", price: 5.2, category: "Rice", description: "Fragrant basmati rice." },
  { id: "sugar", name: "Sugar", price: 1.2, category: "Staples", description: "Refined sugar per kg." },
  { id: "cassava", name: "Cassava (Fresh)", price: 0.6, category: "Fresh", description: "Fresh cassava roots." },
  { id: "irish-potatoes", name: "Irish Potatoes", price: 1.0, category: "Fresh", description: "Cleaned potatoes per kg." },
  { id: "sweet-potatoes", name: "Sweet Potatoes", price: 0.9, category: "Fresh", description: "Sweet and soft." },
  { id: "bananas", name: "Bananas", price: 0.7, category: "Fruits", description: "Ripe bananas bundle." },
  { id: "yams", name: "Yams", price: 1.3, category: "Fresh", description: "Starchy yams per kg." },
  { id: "vegetables-mixed", name: "Mixed Vegetables", price: 2.2, category: "Vegetables", description: "Daily fresh green vegetables." },
  { id: "spices", name: "Spices Pack", price: 1.9, category: "Spices", description: "Assorted local spices." },
  // New additions
  { id: "meat-beef", name: "Beef Meat", price: 6.5, category: "Meat", description: "Fresh local beef per kg." },
  { id: "meat-chicken", name: "Chicken", price: 5.8, category: "Meat", description: "Fresh farm chicken per kg." },
  { id: "eggs", name: "Eggs", price: 2.5, category: "Poultry", description: "Tray of 30 fresh eggs." },
  { id: "water-mineral", name: "Mineral Water", price: 0.8, category: "Beverages", description: "1.5L bottled mineral water." },
  { id: "water-distilled", name: "Distilled Water", price: 1.2, category: "Beverages", description: "1.5L distilled water for home or office." }
];


const PRODUCT_IMAGES = {
  'meat-beef': '/images/beef.svg',
  'meat-chicken': '/images/chicken.svg',
  'eggs': '/images/eggs.svg',
  'water-mineral': '/images/mineral-water.svg',
  'water-distilled': '/images/distilled-water.svg'
};


export default function App() {
  const [view, setView] = useState("home");
  const [cart, setCart] = useState(() => {
    try {
      const s = localStorage.getItem("qb_cart");
      return s ? JSON.parse(s) : {};
    } catch (e) {
      return {};
    }
  });
  const [query, setQuery] = useState("");
  useEffect(() => {
    localStorage.setItem("qb_cart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(product, qty = 1) {
    setCart(prev => {
      const next = { ...prev };
      if (!next[product.id]) next[product.id] = { ...product, qty: 0 };
      next[product.id].qty += qty;
      return next;
    });
  }

  function updateQty(id, qty) {
    setCart(prev => {
      const next = { ...prev };
      if (!next[id]) return next;
      next[id].qty = qty;
      if (next[id].qty <= 0) delete next[id];
      return next;
    });
  }

  function clearCart() {
    setCart({});
  }

  const cartItems = Object.values(cart);
  const subtotal = cartItems.reduce((s, it) => s + it.price * it.qty, 0);

  function CheckoutMock() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [note, setNote] = useState("");
    const [done, setDone] = useState(false);

    function placeOrder(e) {
      e.preventDefault();
      const order = { name, phone, address, note, items: cartItems, total: subtotal, date: new Date().toISOString() };
      console.log("Order placed", order);
      clearCart();
      setDone(true);
    }

    if (done) return (
      <div className="p-6 bg-green-50 rounded-md">
        <h3 className="text-lg font-semibold">Order placed — thank you!</h3>
        <p className="mt-2">We received your order and will contact you at the number provided.</p>
        <button onClick={() => setView('home')} className="mt-4 px-4 py-2 rounded bg-green-600 text-white">Back to Home</button>
      </div>
    );

    return (
      <form onSubmit={placeOrder} className="space-y-4">
        <div>
          <label className="block text-sm">Full name</label>
          <input required value={name} onChange={e => setName(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm">Phone</label>
          <input required value={phone} onChange={e => setPhone(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm">Delivery address / pickup details</label>
          <input required value={address} onChange={e => setAddress(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label className="block text-sm">Note (optional)</label>
          <textarea value={note} onChange={e => setNote(e.target.value)} className="w-full p-2 border rounded" />
        </div>
        <div className="flex items-center justify-between">
          <span className="font-semibold">Total: ${subtotal.toFixed(2)}</span>
          <button type="submit" className="px-4 py-2 rounded bg-green-600 text-white">Place Order</button>
        </div>
      </form>
    );
  }

  function ProductsView() {
    const filtered = PRODUCTS.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()));
    return (
      <div>
        <div className="flex items-center gap-3 mb-4">
          <input placeholder="Search products or category" value={query} onChange={e => setQuery(e.target.value)} className="flex-1 p-2 border rounded" />
          <button onClick={() => setQuery('')} className="px-3 py-2 border rounded">Clear</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filtered.map(p => (
            <div key={p.id} className="p-4 border rounded shadow-sm bg-white">
              <div className="h-28 bg-green-50 rounded mb-3 flex items-center justify-center text-green-700 font-semibold">{ PRODUCT_IMAGES[p.id] ? (<img src={PRODUCT_IMAGES[p.id]} alt={p.name} className="h-full object-contain"/>) : p.category }</div>
              <h4 className="font-semibold">{p.name}</h4>
              <p className="text-sm text-gray-600">{p.description}</p>
              <div className="mt-3 flex items-center justify-between">
                <div className="text-lg font-bold">${p.price.toFixed(2)}</div>
                <div className="flex items-center gap-2">
                  <button onClick={() => addToCart(p, 1)} className="px-3 py-1 rounded bg-green-600 text-white">Add</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <LOGO />
            <div>
              <div className="font-bold text-lg">QuickBite Mobile Market</div>
              <div className="text-xs text-gray-500">rich food at your table</div>
            </div>
          </div>
          <nav className="space-x-3 hidden md:flex">
            <button onClick={() => setView('home')} className="px-3 py-2 rounded hover:bg-gray-100">Home</button>
            <button onClick={() => setView('products')} className="px-3 py-2 rounded hover:bg-gray-100">Products</button>
            <button onClick={() => setView('about')} className="px-3 py-2 rounded hover:bg-gray-100">About</button>
            <button onClick={() => setView('locations')} className="px-3 py-2 rounded hover:bg-gray-100">Locations</button>
            <button onClick={() => setView('contact')} className="px-3 py-2 rounded hover:bg-gray-100">Contact</button>
          </nav>
            <div className="ml-4 hidden md:block"><button onClick={()=>setView('admin')} className="px-3 py-2 rounded border">Admin</button></div>
          <div className="flex items-center gap-3">
            <div className="hidden md:block text-sm">+256 783619178</div>
            <button onClick={() => setView('cart')} className="px-3 py-2 rounded border">Cart ({cartItems.length})</button>
            <button onClick={() => setView('checkout')} className="px-3 py-2 rounded bg-green-600 text-white">Checkout</button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {view === 'home' && (
          <section className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h1 className="text-3xl font-bold mb-3">Why not food? Hello with your desired products</h1>
              <p className="text-gray-700 mb-4">QuickBite brings fresh foods, cereals, flours, fruits, vegetables and daily essentials right to Kamwokya. Order online for pickup or delivery — easy, fast and nutritious.</p>
              <div className="flex gap-3">
                <button onClick={() => setView('products')} className="px-4 py-2 rounded bg-green-600 text-white">Shop products</button>
                <button onClick={() => setView('locations')} className="px-4 py-2 rounded border">Find our stop</button>
              </div>
              <div className="mt-6 bg-white p-4 rounded shadow-sm">
                <h4 className="font-semibold">How it works</h4>
                <ol className="list-decimal list-inside text-sm text-gray-700 mt-2 space-y-1">
                  <li>Browse products and add to cart.</li>
                  <li>Choose pickup at Kamwokya (Opposite Rubis petrol station) or request delivery.</li>
                  <li>Pay on pickup or pay via mobile money (mocked in this demo).</li>
                </ol>
              </div>
            </div>
            <div className="bg-white p-6 rounded shadow-sm">
              <h3 className="font-semibold mb-3">Featured items</h3>
              <div className="grid grid-cols-1 gap-3">
                {PRODUCTS.slice(0,4).map(p => (
                  <div key={p.id} className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold">{p.name}</div>
                      <div className="text-xs text-gray-500">{p.category}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">${p.price.toFixed(2)}</div>
                      <button onClick={() => addToCart(p,1)} className="mt-2 px-3 py-1 rounded bg-green-600 text-white text-sm">Add</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {view === 'products' && <ProductsView />}

        {view === 'cart' && (
          <section>
            <h2 className="text-2xl font-semibold mb-4">Your cart</h2>
            {cartItems.length === 0 ? (
              <div className="p-6 bg-white rounded">Your cart is empty. <button onClick={() => setView('products')} className="ml-2 underline">Shop now</button></div>
            ) : (
              <div className="grid md:grid-cols-3 gap-4">
                <div className="md:col-span-2 bg-white p-4 rounded">
                  {cartItems.map(it => (
                    <div key={it.id} className="flex items-center justify-between border-b py-3">
                      <div className="flex items-center gap-3">
                        {PRODUCT_IMAGES[it.id] && <img src={PRODUCT_IMAGES[it.id]} alt={it.name} className="w-16 h-12 object-contain rounded" />}
                        <div>
                          <div className="font-semibold">{it.name}</div>
                          <div className="text-sm text-gray-600">{it.category}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <input type="number" value={it.qty} min={0} onChange={e => updateQty(it.id, Number(e.target.value))} className="w-20 p-1 border rounded text-center" />
                        <div className="font-semibold">${(it.price * it.qty).toFixed(2)}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <aside className="bg-white p-4 rounded">
                  <div className="font-semibold">Order summary</div>
                  <div className="mt-2">Items: {cartItems.length}</div>
                  <div className="mt-2 font-bold">Subtotal: ${subtotal.toFixed(2)}</div>
                  <div className="mt-4 flex gap-2">
                    <button onClick={() => setView('checkout')} className="flex-1 px-3 py-2 rounded bg-green-600 text-white">Checkout</button>
                    <button onClick={() => clearCart()} className="px-3 py-2 rounded border">Clear</button>
                  </div>
                </aside>
              </div>
            )}
          </section>
        )}

        {view === 'checkout' && (
          <section>
            <h2 className="text-2xl font-semibold mb-4">Checkout</h2>
            {cartItems.length === 0 ? (
              <div className="p-6 bg-white rounded">Your cart is empty. Add items before checking out.</div>
            ) : <CheckoutMock />}
        </section>
        )}

        {view === 'about' && (
          <section className="bg-white p-6 rounded">
            <h2 className="text-2xl font-semibold">About QuickBite</h2>
            <p className="mt-3 text-gray-700">QuickBite Mobile Market is committed to bringing nutritious, fresh and affordable food to everyone. We provide a clean, safe and convenient way to access cereals, flours, fruits, vegetables and household staples. Our mission is "nutrition, free environment, with easy access of food to all people."</p>
            <div className="mt-4">
              <h4 className="font-semibold">Why choose us</h4>
              <ul className="list-disc list-inside mt-2 text-sm text-gray-700">
                <li>Fresh daily supplies from trusted vendors.</li>
                <li>Simple online ordering and pickup at Kamwokya.</li>
                <li>Wide variety: cereals, flours, rice, vegetables and spices.</li>
              </ul>
            </div>
          </section>
        )}

        {view === 'locations' && (
          <section className="bg-white p-6 rounded">
            <h2 className="text-2xl font-semibold">Where to find us</h2>
            <p className="mt-2">Kamwokya market — opposite Rubis petrol station</p>
            <div className="mt-4">
              <iframe title="Kamwokya map" src="https://www.google.com/maps?q=kamwokya%20market%20opposite%20rubis%20petrol%20station&output=embed" className="w-full h-64 border rounded" />
            </div>
            <div className="mt-4 text-sm text-gray-600">Stop by our mobile market during market hours or order online for pickup.</div>
          </section>
        )}

        {view === 'contact' && (
          <section className="bg-white p-6 rounded">
            <h2 className="text-2xl font-semibold">Contact & Order</h2>
            <p className="mt-2">Phone / WhatsApp: +256 783619178 | +256 705864490</p>
            <div className="mt-4 grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold">Order by phone</h4>
                <p className="text-sm text-gray-700 mt-1">Call or send a WhatsApp message with your order and pickup/delivery details.</p>
              </div>
              <div>
                <h4 className="font-semibold">Send us a message</h4>
                <form onSubmit={(e) => { e.preventDefault(); alert('Message sent (demo)'); }} className="space-y-3">
                  <input required placeholder="Your name" className="w-full p-2 border rounded" />
                  <input required placeholder="Phone number" className="w-full p-2 border rounded" />
                  <textarea placeholder="Message / order details" className="w-full p-2 border rounded" />
                  <div className="flex gap-2">
                    <button className="px-3 py-2 rounded bg-green-600 text-white">Send</button>
                    <button type="reset" className="px-3 py-2 rounded border">Reset</button>
                  </div>
                </form>
              </div>
            </div>
          </section>
        )}

      
{view === 'admin' && (
  <section>
    <AdminPage />
  </section>
)}

      </main>

      <footer className="bg-white mt-12 py-6">
        <div className="max-w-6xl mx-auto px-4 text-sm text-gray-600 flex flex-col md:flex-row justify-between">
          <div>© {new Date().getFullYear()} QuickBite Mobile Market — rich food at your table</div>
          <div>Kamwokya market (Opposite Rubis) • +256 783619178 • +256 705864490</div>
        </div>
      </footer>
    </div>
  );
}

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Cart from './components/Cart';

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id, delta) => {
    setCart((prevCart) => 
      prevCart.map((item) => {
        if (item.id === id) {
          const newQuantity = item.quantity + delta;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      })
    );
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white font-sans selection:bg-red-600 selection:text-white" dir="ltr">
      <Navbar cartItemCount={cartItemCount} setIsCartOpen={setIsCartOpen} />
      
      <Cart 
        isOpen={isCartOpen} 
        setIsOpen={setIsCartOpen} 
        cart={cart} 
        updateQuantity={updateQuantity} 
        removeFromCart={removeFromCart} 
      />

      <main>

        
        <Hero />
        
        {/* Why Choose Us Section */}
        <section className="py-20 bg-[#111] px-6 border-y border-white/5">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            <div className="p-6 bg-[#1a1a1a] rounded-3xl border border-white/5 hover:border-red-600/50 transition-colors">
              <div className="w-16 h-16 mx-auto bg-red-600 rounded-full flex items-center justify-center text-3xl mb-6">🔥</div>
              <h3 className="text-xl font-black uppercase text-white mb-3">Always Fresh</h3>
              <p className="text-gray-400">Never frozen. Our ingredients are sourced locally and prepared fresh daily.</p>
            </div>
            <div className="p-6 bg-[#1a1a1a] rounded-3xl border border-white/5 hover:border-amber-500/50 transition-colors">
              <div className="w-16 h-16 mx-auto bg-amber-500 rounded-full flex items-center justify-center text-3xl mb-6 text-black">🍔</div>
              <h3 className="text-xl font-black uppercase text-white mb-3">Signature Smash</h3>
              <p className="text-gray-400">Our unique smash technique locks in all the juicy flavors for the perfect bite.</p>
            </div>
            <div className="p-6 bg-[#1a1a1a] rounded-3xl border border-white/5 hover:border-red-600/50 transition-colors">
              <div className="w-16 h-16 mx-auto bg-red-600 rounded-full flex items-center justify-center text-3xl mb-6">⚡</div>
              <h3 className="text-xl font-black uppercase text-white mb-3">Fast Delivery</h3>
              <p className="text-gray-400">Hot and crispy delivered to your door in record time.</p>
            </div>
          </div>
        </section>

        <Menu addToCart={addToCart} />
      </main>
      {/* Customer Reviews Section */}
        <section className="py-24 bg-[#0a0a0a] px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black text-center text-white mb-16 uppercase tracking-tight">
              What <span className="text-red-600">People Say</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: 'Sarah M.', text: 'Hands down the best smash burger I have ever had. The crispy edges are perfection!', stars: '⭐⭐⭐⭐⭐' },
                { name: 'Ahmed K.', text: 'The spicy crunch chicken is addictive. Delivery was super fast and food was piping hot.', stars: '⭐⭐⭐⭐⭐' },
                { name: 'Jessica T.', text: 'Great vibe, amazing food. The truffle fries are a must-try. Highly recommended.', stars: '⭐⭐⭐⭐' }
              ].map((review, i) => (
                <div key={i} className="bg-[#111] p-8 rounded-3xl border border-white/5 relative">
                  <div className="text-red-600 text-4xl font-serif absolute top-4 right-6">"</div>
                  <div className="text-sm mb-4">{review.stars}</div>
                  <p className="text-gray-400 italic mb-6">"{review.text}"</p>
                  <h4 className="text-white font-bold uppercase">{review.name}</h4>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* App Download Banner */}
        <section className="py-0 bg-red-600 overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6">
            <div className="py-16 md:py-24 flex-1 text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4 uppercase">Get The App</h2>
              <p className="text-white/80 text-lg mb-8 max-w-md font-medium">Order faster, track your delivery, and get exclusive mobile-only deals and rewards.</p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <button className="bg-black text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-900 transition-colors border border-white/20">
                  <span>🍏 App Store</span>
                </button>
                <button className="bg-black text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-900 transition-colors border border-white/20">
                  <span>▶️ Google Play</span>
                </button>
              </div>
            </div>
            <div className="flex-1 hidden md:block relative h-full">
               {/* صورة تعبيرية لموبايل */}
              <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=400&q=80" alt="Mobile App" className="absolute -bottom-20 right-0 w-80 h-auto rounded-t-3xl border-8 border-black shadow-2xl rotate-12" />
            </div>
          </div>
        </section>

      <footer className="py-12 bg-black text-center text-gray-500 font-bold uppercase tracking-wider text-sm">
        <p>Crunch & Smash © {new Date().getFullYear()} All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
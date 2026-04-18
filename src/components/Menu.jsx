import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

const menuItems = [
  { id: 1, name: 'Spicy Crunch Bucket', desc: '8 pcs of extra crispy fried chicken.', price: 24.99, category: 'Chicken', imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80' },
  { id: 2, name: 'The Double Smash', desc: 'Double beef patty, cheddar, house sauce.', price: 14.50, category: 'Burgers', imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80' },
  { id: 3, name: 'Classic Chicken Sandwich', desc: 'Crispy breast, pickles, mayo.', price: 11.99, category: 'Chicken', imageUrl: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=600&q=80' },
  { id: 4, name: 'Loaded Cheese Fries', desc: 'Crispy fries with liquid cheese and jalapeños.', price: 6.50, category: 'Sides', imageUrl: 'https://images.unsplash.com/photo-1576107232684-1279f3908581?auto=format&fit=crop&w=600&q=80' },
  { id: 5, name: 'Oreo Milkshake', desc: 'Thick hand-spun shake with crushed Oreos.', price: 5.99, category: 'Drinks', imageUrl: 'https://images.unsplash.com/photo-1572490122747-3968b75bb699?auto=format&fit=crop&w=600&q=80' },
  { id: 6, name: 'Classic Cola', desc: 'Ice cold refreshing cola.', price: 2.50, category: 'Drinks', imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80' },
  { id: 7, name: 'Fresh Lemonade', desc: 'Freshly squeezed lemons with a hint of mint.', price: 3.99, category: 'Drinks', imageUrl: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80' },
  { id: 8, name: 'Iced Peach Tea', desc: 'Brewed black tea with sweet peach syrup.', price: 4.50, category: 'Drinks', imageUrl: 'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=600&q=80' }
];

const categories = ['All', 'Chicken', 'Burgers', 'Sides', 'Drinks'];

export default function Menu({ addToCart }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const filteredMenu = activeCategory === 'All' ? menuItems : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-[#0a0a0a] px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-black text-center text-white mb-12 uppercase tracking-tight"
        >
          Explore <span className="text-red-600">The Menu</span>
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-2 rounded-full font-bold uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat ? 'bg-red-600 text-white scale-105' : 'bg-[#1a1a1a] text-white hover:bg-red-600/20 hover:text-red-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMenu.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }} 
              className="bg-[#111] rounded-3xl overflow-hidden border border-white/5 hover:border-red-600/50 hover:shadow-[0_0_30px_rgba(220,38,38,0.1)] transition-all duration-300 group flex flex-col"
            >
              <div className="h-56 w-full relative overflow-hidden">
                <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <span className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm text-amber-500 px-4 py-2 rounded-full font-black text-lg">
                  ${item.price.toFixed(2)}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-2xl font-black text-white group-hover:text-red-500 transition-colors mb-2 uppercase tracking-wide">
                  {item.name}
                </h3>
                <p className="text-gray-400 font-medium leading-relaxed flex-1">
                  {item.desc}
                </p>
                <button 
                  onClick={() => addToCart(item)}
                  className="mt-6 w-full bg-[#1a1a1a] text-white border border-white/10 py-4 rounded-xl font-black uppercase tracking-wider hover:bg-red-600 hover:border-red-600 transition-all flex justify-center items-center gap-2 group-hover:shadow-lg"
                >
                  <ShoppingCart size={20} />
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
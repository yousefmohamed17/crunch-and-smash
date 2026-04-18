import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus } from 'lucide-react';

const Cart = ({ isOpen, setIsOpen, cart, updateQuantity, removeFromCart }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          <motion.div
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            onClick={(e) => e.stopPropagation()} 
            className="fixed top-0 right-0 h-full w-full md:w-96 bg-[#0f0f0f] border-l border-white/10 z-[70] flex flex-col shadow-2xl"
            dir="ltr"
          >
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-[#1a1a1a]">
              <h2 className="text-2xl font-black text-white uppercase tracking-wider">Your Order</h2>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-red-500 transition-colors">
                <X size={28} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="text-center text-gray-500 mt-20 font-bold text-lg">Your cart is empty. <br/> Let's get crunchy!</div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center bg-[#1a1a1a] p-4 rounded-2xl border border-white/5">
                    <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-cover rounded-xl" />
                    <div className="flex-1">
                      <h4 className="font-bold text-white leading-tight mb-1">{item.name}</h4>
                      <div className="text-amber-500 font-black">${item.price.toFixed(2)}</div>
                      
                      <div className="flex items-center gap-3 mt-2 bg-black rounded-lg w-max px-2 py-1">
                        <button onClick={() => updateQuantity(item.id, -1)} className="text-gray-400 hover:text-white"><Minus size={16}/></button>
                        <span className="text-white font-bold text-sm w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="text-gray-400 hover:text-white"><Plus size={16}/></button>
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-gray-500 hover:text-red-600 transition-colors">
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 bg-[#1a1a1a] border-t border-white/10">
              <div className="flex justify-between items-center mb-6">
                <span className="text-gray-400 font-bold uppercase">Total Amount:</span>
                <span className="text-3xl font-black text-white">${total.toFixed(2)}</span>
              </div>
              <button 
                disabled={cart.length === 0}
                className="w-full bg-red-600 text-white py-4 rounded-xl font-black text-lg uppercase tracking-wider hover:bg-red-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02]"
              >
                Proceed to Checkout
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Cart;
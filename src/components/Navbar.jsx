import React, { useState } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ cartItemCount, setIsCartOpen }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-[#0f0f0f]/95 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Brand Logo */}
        <div className="text-3xl font-black tracking-tighter uppercase flex items-center gap-2">
          <span className="text-red-600">CRUNCH</span>
          <span className="text-white">& SMASH</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 items-center font-bold uppercase tracking-wider text-sm">
          <a href="#" className="text-white hover:text-amber-500 transition-colors">Home</a>
          <a href="#menu" className="text-white hover:text-amber-500 transition-colors">Our Menu</a>
          <a href="#about" className="text-white hover:text-amber-500 transition-colors">Locations</a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-white hover:text-red-500 transition-colors group"
          >
            <ShoppingBag size={28} />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-500 text-black text-[11px] font-black w-5 h-5 flex items-center justify-center rounded-full transform group-hover:scale-110 transition-transform">
                {cartItemCount}
              </span>
            )}
          </button>

          {/* Mobile Toggle Button */}
          <div className="md:hidden text-white cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0f0f0f] border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col px-6 py-6 space-y-6 font-bold uppercase tracking-wider text-center text-lg">
              <a href="#" onClick={() => setIsOpen(false)} className="text-white hover:text-amber-500 transition-colors">Home</a>
              <a href="#menu" onClick={() => setIsOpen(false)} className="text-white hover:text-amber-500 transition-colors">Our Menu</a>
              <a href="#about" onClick={() => setIsOpen(false)} className="text-white hover:text-amber-500 transition-colors">Locations</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
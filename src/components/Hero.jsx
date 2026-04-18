import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="relative min-h-screen w-full bg-[#0a0a0a] overflow-hidden flex flex-col md:flex-row items-center px-6 md:px-20 pt-28 pb-10" dir="ltr">
      
      {/* النصوص */}
      <div className="flex-1 z-10 text-left w-full mt-4 md:mt-0">
        <motion.span 
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          className="text-amber-500 font-bold tracking-[0.3em] uppercase text-sm md:text-base mb-4 block"
        >
          The Ultimate Cravings
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}
          className="text-6xl md:text-8xl font-black text-white mb-6 leading-[0.9] uppercase tracking-tighter"
        >
          CRISPY. <br /> 
          <span className="text-red-600">JUICY.</span> <br /> 
          SMASHED.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="text-gray-400 text-lg max-w-md font-medium mb-10"
        >
          Extra crispy fried chicken and premium smashed burgers, delivered hot straight to your door.
        </motion.p>
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <a href="#menu" className="inline-block bg-red-600 text-white px-10 py-4 rounded-full font-black text-lg uppercase tracking-wide hover:bg-red-700 transition-all shadow-[0_0_30px_rgba(220,38,38,0.3)] border border-red-500/50">
            Order Now
          </a>
        </motion.div>
      </div>

      {/* الصور المتداخلة (بعد التكبير والتظبيط) */}
      <div className="flex-1 relative w-full h-[50vh] md:h-[80vh] mt-16 md:mt-0 flex justify-center items-center">
        
        {/* إضاءة خلفية */}
        <div className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-red-600/20 rounded-full blur-[100px]"></div>

        {/* صورة البرجر الأساسية (تم التكبير) */}
        <motion.img 
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }} 
          animate={{ opacity: 1, scale: 1, rotate: 0 }} 
          transition={{ duration: 0.8, type: 'spring' }}
          src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80" 
          alt="Premium Burger" 
          className="relative z-20 w-72 h-72 md:w-[500px] md:h-[500px] object-cover rounded-full border-[8px] border-[#0a0a0a] shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
        />

        {/* الصورة الفرعية (تم إبعادها قليلاً لتناسب الحجم الجديد) */}
        <motion.img 
          initial={{ opacity: 0, x: 50, y: 50 }} 
          animate={{ opacity: 1, x: 0, y: 0 }} 
          transition={{ duration: 0.8, delay: 0.2, type: 'spring' }}
          src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80" 
          alt="Side Dish" 
          className="absolute z-10 -bottom-4 md:bottom-4 -right-4 md:-right-6 w-48 h-48 md:w-[280px] md:h-[280px] object-cover rounded-[2rem] border-[6px] border-[#111] shadow-2xl rotate-[12deg]"
        />

        {/* بادج الجودة */}
        <motion.div 
          animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          className="absolute z-30 top-4 md:top-16 left-0 md:left-4 bg-amber-500 text-black font-black uppercase px-6 py-4 rounded-full -rotate-12 shadow-xl border-4 border-[#0a0a0a]"
        >
          100% <br /> Fresh
        </motion.div>

      </div>
    </div>
  );
};

export default Hero;
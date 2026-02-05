import React from 'react';
import { motion } from 'framer-motion';

export const FloatingLogo = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 }}
      className="fixed bottom-8 left-8 z-[100] hidden md:block"
    >
      <motion.div
        animate={{
          y: [0, -12, 0],
          rotate: [0, 5, -5, 0]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="relative group"
      >
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full group-hover:bg-blue-500/40 transition-all" />
        
        {/* The Logo */}
        <img 
          src={process.env.PUBLIC_URL + '/logo.png'} 
          alt="Techora Logo" 
          className="w-16 h-16 object-contain relative z-10 filter drop-shadow-lg pointer-events-none"
        />
        
        
        {/* Tooltip */}
        <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-[10px] font-bold py-1 px-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap tracking-widest uppercase">
          Techora Projects
        </div>
      </motion.div>
    </motion.div>
  );
};
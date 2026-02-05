import React from 'react';
import { motion } from 'framer-motion';

export const Navbar = () => (
  <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-100 sticky top-0 bg-white/80 backdrop-blur-md z-50 font-sans">
    <div className="flex items-center gap-3">
      {/* ANIMATED LOGO IMAGE */}
      <motion.div 
        whileHover={{ rotate: 360, scale: 1.1 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="w-10 h-10 flex items-center justify-center"
      >
        <img 
          src={process.env.PUBLIC_URL + '/logo.png'} 
          alt="Techora Logo" 
          className="w-full h-full object-contain"
        />
      </motion.div>
      
      
      <span className="text-xl font-bold tracking-tight text-slate-900">
        Techora <span className="text-blue-600">Projects</span>
      </span>
    </div>

    <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600 uppercase tracking-wider">
      <a href="#about" className="hover:text-blue-600 transition">About</a>
      <a href="#projects" className="hover:text-blue-600 transition">Projects</a>
      <a href="#contact" className="hover:text-blue-600 transition">Contact</a>
      <a href="#request" className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-slate-900 transition">Hire Us</a>
    </div>
  </nav>
);
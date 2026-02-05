import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, FileText, Presentation, BookOpen, CheckCircle, Sparkles, Timer } from 'lucide-react';
import { PaymentModal } from './PaymentModal';

export const AcademicPackage = () => {
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);

  return (
    <section id="academic" className="py-24 bg-slate-50 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-[10px] font-black uppercase tracking-widest">
              <Sparkles size={14} /> The Academic Authority
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight tracking-tighter">
              B.Tech Final Year <br/> 
              <span className="text-blue-600">Execution Bundle.</span>
            </h2>
            <p className="text-slate-500 text-xl leading-relaxed max-w-lg">
              Get 35+ projects worth of experience. Everything from code to publication-ready research papers.
            </p>
          </motion.div>

          {/* Pricing Card */}
          <motion.div whileHover={{ y: -5 }} className="relative">
             <div className="absolute -top-5 -right-5 z-20 bg-red-600 text-white px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest animate-pulse">
                Special Offer
             </div>
             
             <div className="bg-slate-900 p-12 rounded-[3.5rem] text-white border-4 border-blue-600 shadow-2xl relative overflow-hidden">
                <h3 className="text-2xl font-bold mb-6">Complete Project Bundle</h3>
                
                <div className="mb-8">
                  <div className="text-slate-500 text-2xl font-bold line-through mb-1">₹20,000</div>
                  <div className="flex flex-col">
                    <span className="text-7xl font-black text-white tracking-tighter">₹15,000</span>
                    <span className="text-blue-400 font-bold uppercase tracking-widest text-[10px] mt-2 tracking-[0.3em]">Flat 25% Startup Discount</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-10">
                   <li className="flex items-center gap-3 text-slate-300 text-sm"><CheckCircle className="text-blue-500" size={18}/> IEEE/Springer Format Paper</li>
                   <li className="flex items-center gap-3 text-slate-300 text-sm"><CheckCircle className="text-blue-500" size={18}/> 100+ Page Project Documentation</li>
                   <li className="flex items-center gap-3 text-slate-300 text-sm"><CheckCircle className="text-blue-500" size={18}/> One-on-One Viva Preparation</li>
                </ul>

                <button 
                  onClick={() => setIsPayModalOpen(true)}
                  className="block w-full bg-blue-600 hover:bg-blue-500 text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg transition-all active:scale-95"
                >
                  Book Package Now
                </button>
             </div>
          </motion.div>
        </div>
      </div>

      <PaymentModal 
        isOpen={isPayModalOpen} 
        onClose={() => setIsPayModalOpen(false)} 
        amount="15000" 
        upiId="9398724704@ybl" // <-- Update with your real UPI ID
      />
    </section>
  );
};
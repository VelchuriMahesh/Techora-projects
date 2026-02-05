import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, TrendingUp, Target, BarChart3, Rocket } from 'lucide-react';

export const AdsSection = () => {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="ads" className="px-6 py-24 bg-slate-950 text-white overflow-hidden relative">
      {/* Background Decorative Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-600/10 blur-[120px] rounded-full -z-10" />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16"
      >
        {/* Left Side: Content */}
        <div className="flex-1">
          <motion.div variants={itemVariants} className="flex items-center gap-2 text-blue-400 font-bold mb-6 uppercase tracking-[0.3em] text-xs">
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <TrendingUp size={16} />
            </div>
            Business Growth Engine
          </motion.div>

          <motion.h2 variants={itemVariants} className="text-5xl md:text-7xl font-black mb-8 leading-[1.1] tracking-tighter">
            Scale Your Brand <br/>
            <motion.span 
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-emerald-400 to-blue-400 bg-[length:200%_auto]"
            >
              DionGroups.
            </motion.span>
          </motion.h2>

          <motion.p variants={itemVariants} className="text-slate-400 text-xl mb-10 leading-relaxed max-w-xl">
            Through our exclusive partnership with <span className="text-white font-bold">DionGroups</span>, we provide high-performance digital advertising integration. 
            <br/><br/>
            Most teams just build; <span className="text-blue-400 underline decoration-2 underline-offset-8 font-bold">we help you dominate.</span>
          </motion.p>

          <motion.div variants={itemVariants}>
            <a 
              href="https://diongroups.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-4 bg-white text-slate-950 px-10 py-5 rounded-[2rem] font-black hover:bg-blue-500 hover:text-white transition-all duration-500 shadow-2xl shadow-blue-500/20"
            >
              Explore DionGroups 
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ExternalLink size={20} />
              </motion.div>
            </a>
          </motion.div>
        </div>

        {/* Right Side: Animated Grid */}
        <div className="flex-1 w-full grid grid-cols-2 gap-6 relative">
          
          {/* Precise Targeting Card */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -10, borderColor: "rgba(59, 130, 246, 0.5)" }}
            className="bg-slate-900/50 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/5 flex flex-col items-center text-center group"
          >
            <motion.div 
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="mb-6 p-4 bg-blue-500/10 rounded-2xl text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-500"
            >
              <Target size={40} />
            </motion.div>
            <h4 className="font-bold text-lg">Precise <br/> Targeting</h4>
          </motion.div>

          {/* Real-time ROI Card */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -10, borderColor: "rgba(16, 185, 129, 0.5)" }}
            className="bg-slate-900/50 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/5 flex flex-col items-center text-center group"
          >
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="mb-6 p-4 bg-emerald-500/10 rounded-2xl text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-500"
            >
              <BarChart3 size={40} />
            </motion.div>
            <h4 className="font-bold text-lg">Real-time <br/> ROI</h4>
          </motion.div>

          {/* Partner Site Branding Card */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-blue-600 to-indigo-700 p-10 rounded-[2.5rem] col-span-2 text-center relative overflow-hidden group"
          >
            <div className="relative z-10">
              <div className="flex justify-center gap-2 mb-4">
                 <Rocket className="text-white/50 group-hover:text-white transition-colors" size={20} />
              </div>
              <p className="text-xs uppercase font-black tracking-[0.4em] mb-2 opacity-70">Official Partner Ecosystem</p>
              <h3 className="text-3xl font-black italic tracking-tighter">www.diongroups.com</h3>
            </div>
            
            {/* Animated Glow on Card */}
            <motion.div 
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
import React from 'react';
import { motion } from 'framer-motion';import { Github, Linkedin, Mail, MapPin } from 'lucide-react';

// 1. IMPORT ALL COMPONENTS
import { Navbar } from './components/Navbar';
import { ServiceCard } from './components/ServiceCard';
import { Experience } from './components/Experience';
import { Portfolio } from './components/Portfolio';
import { TrustSection } from './components/TrustSection';
import { AdsSection } from './components/AdsSection';
import { ProjectForm } from './components/ProjectForm';
import { PaymentModal } from './components/PaymentModal';
import { About } from './components/About';
import { AcademicPackage } from './components/AcademicPackage';
import { AuraSolver } from './components/AuraSolver';

// 2. IMPORT ICONS
import { Cpu, Smartphone, Globe } from 'lucide-react';

function App() {
  return (
    <div className="antialiased font-sans bg-white scroll-smooth overflow-x-hidden relative">
      
      {/* --- BACKGROUND LAYER & FLOATING WIDGETS --- */}
      <AuraSolver />
    

      {/* --- NAVIGATION --- */}
      <Navbar />
      
      {/* --- HERO SECTION --- */}
      <header className="px-6 py-28 text-center max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-6xl md:text-9xl font-black text-slate-900 mb-8 tracking-tighter leading-none">
            WayZen Tech<br/>
            <motion.span 
              initial={{ backgroundPosition: '0% 50%' }}
              animate={{ backgroundPosition: '100% 50%' }}
              transition={{ duration: 5, repeat: Infinity, repeatType: "reverse" }}
              className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-[length:200%_auto]"
            >
              Projects.
            </motion.span>
          </h1>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Engineering the future of AI, Apps, and Full-Stack solutions. 
          Expertly crafted code for ambitious founders and research-grade projects.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center gap-4"
        >
          <a href="#request" className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold shadow-2xl hover:bg-blue-600 transition transform hover:scale-105 active:scale-95">
            Start Your Request
          </a>
        </motion.div>
      </header>

      {/* --- ABOUT SECTION --- */}
      <About />

      {/* --- SERVICES SECTION --- */}
      <section id="services" className="px-6 py-20 bg-slate-50/30 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 leading-tight">Our Technical Stack</h2>
            <p className="text-slate-500 mt-2">Specialized development for high-impact results.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard 
              title="AI & Machine Learning" 
              icon={Cpu} 
              color="purple"
              skills={["Python", "TensorFlow / PyTorch", "Deep Learning", "Model Deployment"]}
            />
            <ServiceCard 
              title="App Development" 
              icon={Smartphone} 
              color="blue"
              skills={["Java / Kotlin / Swift", "Flutter / React Native", "Firebase", "App Store"]}
            />
            <ServiceCard 
              title="Full Stack Web" 
              icon={Globe} 
              color="emerald"
              skills={["Next.js / React", "Node.js / Express", "MongoDB / SQL", "Cloud Hosting"]}
            />
          </div>
        </div>
      </section>

      {/* --- CORE CONTENT SECTIONS --- */}
    
      <Experience />
      <Portfolio />
      <AcademicPackage />
      <PaymentModal/>
      <AdsSection />
      <TrustSection />
      <ProjectForm />
     

      {/* --- FOOTER --- */}
     <footer className="py-20 bg-slate-950 border-t border-blue-500/20 relative z-10 overflow-hidden">
  {/* Subtle Background Glow */}
  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
  
  <div className="max-w-7xl mx-auto px-8">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
      
      {/* Brand Section */}
      <div className="col-span-1 md:col-span-2 space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.4)]">
            <span className="text-white font-black italic">W</span>
          </div>
          <h3 className="text-white font-black tracking-tighter text-2xl italic uppercase">WayZen Tech</h3>
        </div>
        <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
          Engineering the future of AI, Apps, and Full-Stack solutions. 
          Bridging the gap between complex academic research and scalable production ecosystems.
        </p>
      </div>

      {/* Connectivity Section */}
      <div className="space-y-6">
        <h4 className="text-blue-500 font-bold uppercase tracking-[0.2em] text-[10px]">Connectivity</h4>
        <ul className="space-y-4">
          <li>
            <a href="mailto:velchurimahesh77@gmail.com" className="text-slate-300 hover:text-white transition-colors flex items-center gap-3 text-sm italic">
              <Mail size={16} className="text-blue-500" /> wayzentech@gmail.com
            </a>
          </li>
          <li className="text-slate-300 flex items-center gap-3 text-sm italic">
            <MapPin size={16} className="text-blue-500" /> Bengaluru, India (BTM Hub)
          </li>
        </ul>
      </div>

      {/* Socials & Network */}
      <div className="space-y-6">
        <h4 className="text-blue-500 font-bold uppercase tracking-[0.2em] text-[10px]">Network</h4>
        <div className="flex gap-5">
          <a href="#" className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-slate-400 hover:text-blue-500 hover:border-blue-500/50 transition-all transform hover:-translate-y-1">
            <Linkedin size={20} />
          </a>
          <a href="#" className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-slate-400 hover:text-white hover:border-white/50 transition-all transform hover:-translate-y-1">
            <Github size={20} />
          </a>
        </div>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
      <p className="text-slate-500 text-[10px] uppercase tracking-[0.3em] font-bold">
        © 2024 WayZen Tech • Lead Architect: <span className="text-slate-300">Mahesh Velchuri</span>
      </p>
      <div className="flex gap-6 text-[10px] uppercase tracking-widest font-black italic text-slate-600">
        <span className="hover:text-blue-500 cursor-pointer transition-colors">Clean Architecture</span>
        <span className="hover:text-blue-500 cursor-pointer transition-colors">Research-Grade</span>
      </div>
    </div>
  </div>
</footer>
    </div>
  );
}

export default App;
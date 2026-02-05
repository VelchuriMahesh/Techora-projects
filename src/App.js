import React from 'react';
import { motion } from 'framer-motion';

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
import { FloatingLogo } from './components/FloatingLogo';
import { AuraSolver } from './components/AuraSolver';

// 2. IMPORT ICONS
import { Cpu, Smartphone, Globe } from 'lucide-react';

function App() {
  return (
    <div className="antialiased font-sans bg-white scroll-smooth overflow-x-hidden relative">
      
      {/* --- BACKGROUND LAYER & FLOATING WIDGETS --- */}
      <AuraSolver />
      <FloatingLogo />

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
            Techora <br/>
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
      <footer className="py-12 text-center text-slate-400 text-sm border-t border-slate-50 relative z-10 bg-white/50 backdrop-blur-md">
        <p>© 2024 Techora Projects. All rights reserved. Partnered with DionGroups Technology.</p>
      </footer>
    </div>
  );
}

export default App;
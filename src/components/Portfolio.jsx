import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Eye, LineChart, AppWindow, ArrowRight, ShieldCheck, Cpu, Zap } from 'lucide-react';

const projectData = {
  "AI & Research": {
    icon: <Brain size={20} />,
    projects: [
      "Machine Translation for Low-Resource Languages",
      "DeepLip – Real-Time Lip Reading Framework",
      "EEG-Based Emotional State Detection",
      "Automatic Skin Cancer Detection (Lightweight)",
      "Chronic Kidney Disease Prediction (Ensemble)",
      "Explainable ML for Fetal Health (CTG)",
      "Optimized Alzheimer’s Detection (MRI)",
      "Named Entity Recognition (Medical Records)"
    ]
  },
  "Computer Vision": {
    icon: <Eye size={20} />,
    projects: [
      "Automated Forest Fire Detection (Satellite)",
      "Predicting Flood Risk Areas (Aerial)",
      "AI Crop Health & Pest Risk Tracking"
    ]
  },
  "Market & Apps": {
    icon: <LineChart size={20} />,
    projects: [
      "GNN-Based Stock Price Prediction",
      "Smart Navigation Aid (Vision AI)",
      "Suryawave – Integrated Vision AI Platform"
    ]
  }
};

export const Portfolio = () => {
  const [activeTab, setActiveTab] = useState("AI & Research");

  return (
    <section id="projects" className="py-16 bg-white text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Compact Header */}
        <div className="flex items-end justify-between mb-10 border-b border-slate-100 pb-6">
          <div>
            <div className="flex items-center gap-2 text-blue-600 font-bold uppercase tracking-[0.2em] text-[10px] mb-2">
              <Zap size={14} className="fill-blue-600" /> Professional Portfolio
            </div>
            <h2 className="text-4xl font-black tracking-tighter italic uppercase">
              Mission <span className="text-blue-600">Deliveries.</span>
            </h2>
          </div>
          <div className="hidden md:block text-right">
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Success Rate</p>
            <p className="text-2xl font-black text-slate-900">100%</p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* LEFT: SLIM TABS */}
          <div className="lg:w-1/4">
            <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0">
              {Object.keys(projectData).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex items-center gap-3 px-5 py-4 rounded-xl font-bold whitespace-nowrap transition-all duration-300 ${
                    activeTab === tab 
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-100" 
                    : "bg-slate-50 text-slate-500 hover:bg-slate-100"
                  }`}
                >
                  <span className={activeTab === tab ? "text-white" : "text-blue-500"}>
                    {projectData[tab].icon}
                  </span>
                  <span className="text-xs uppercase tracking-wider">{tab}</span>
                </button>
              ))}
            </div>
            
            {/* Minimalist Badge */}
            <div className="mt-6 p-5 bg-blue-50/50 rounded-2xl border border-blue-100 hidden lg:block">
              <div className="flex items-center gap-2 text-blue-600 mb-1">
                <ShieldCheck size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest">Verified Builds</span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Production-ready codebases with full technical documentation.</p>
            </div>
          </div>

          {/* RIGHT: COMPACT GRID FEED */}
          <div className="lg:w-3/4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-3"
              >
                {projectData[activeTab].projects.map((project, idx) => (
                  <motion.div 
                    key={project}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="group p-4 bg-white border border-slate-100 rounded-xl flex items-start gap-4 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/5 transition-all cursor-default"
                  >
                    <div className="mt-1 w-6 h-6 rounded-lg bg-slate-50 flex items-center justify-center text-[10px] font-bold text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      {idx + 1}
                    </div>
                    <h3 className="flex-1 font-bold text-slate-700 text-sm leading-snug group-hover:text-slate-900 transition-colors">
                      {project}
                    </h3>
                  </motion.div>
                ))}

                {/* Compact Mini-CTA */}
                <motion.a 
                  href="#request"
                  className="md:col-span-2 flex items-center justify-between p-4 bg-slate-900 rounded-xl text-white group hover:bg-blue-600 transition-all mt-2"
                >
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] ml-2">Request Custom Development</span>
                  <div className="flex items-center gap-2 text-[10px] font-bold bg-white/10 px-3 py-1 rounded-lg">
                    LET'S GO <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.a>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
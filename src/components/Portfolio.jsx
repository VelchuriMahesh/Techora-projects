import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Eye, LineChart, AppWindow, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';

const projectData = {
  "AI & Research": {
    icon: <Brain size={24} />,
    projects: [
      "Machine Translation for Low-Resource Languages using Transformers",
      "DeepLip – Real-Time Lip Reading Framework for Silent Speech",
      "EEG-Based Emotional State Detection using Hybrid Deep Neural Architectures",
      "Automatic Skin Cancer Detection and Segmentation (Lightweight Networks)",
      "Chronic Kidney Disease Prediction using CNN, LSTM, and Ensemble Models",
      "Explainable ML for Automated Fetal Health Classification (CTG Data)",
      "Optimized Alzheimer’s Detection using EfficientNet on MRI Scans",
      "Named Entity Recognition in Medical Records using Deep Learning"
    ]
  },
  "Computer Vision": {
    icon: <Eye size={24} />,
    projects: [
      "Automated Detection of Forest Fires from Satellite Imagery",
      "Predicting Flood Risk Areas based on Aerial Images",
      "AI-powered Crop Health & Pest Risk Tracking (Multispectral Imaging)"
    ]
  },
  "Market Intelligence": {
    icon: <LineChart size={24} />,
    projects: [
      "Stock Market Price Prediction using Graph Neural Networks (GNNs) with Autoencoder-Denoised Temporal Modeling"
    ]
  },
  "Production Apps": {
    icon: <AppWindow size={24} />,
    projects: [
      "Smart Navigation Aid for Visually Impaired People (Real-time Vision AI)",
      "Suryawave – Vision AI Pro: Integrated Computer Vision Platform"
    ]
  }
};

export const Portfolio = () => {
  const [activeTab, setActiveTab] = useState("AI & Research");

  return (
    <section id="projects" className="py-24 bg-white text-slate-900 relative overflow-hidden">
      {/* Subtle Top Border Decoration */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-slate-100" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* LEFT SIDE: CONTROL PANEL */}
          <div className="lg:w-1/3">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="sticky top-32"
            >
              <div className="flex items-center gap-2 text-blue-600 font-bold uppercase tracking-[0.3em] text-[10px] mb-4">
                <Cpu size={14} /> Project Ecosystem
              </div>
              <h2 className="text-5xl font-black mb-8 tracking-tighter leading-none">
                Mission <br/> <span className="text-slate-400 underline decoration-blue-500 decoration-4 underline-offset-8">Deliveries.</span>
              </h2>
              
              <div className="flex flex-col gap-2">
                {Object.keys(projectData).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex items-center justify-between px-6 py-5 rounded-2xl font-bold transition-all duration-300 group ${
                      activeTab === tab 
                      ? "bg-blue-600 text-white shadow-xl shadow-blue-100" 
                      : "bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={activeTab === tab ? "text-white" : "text-blue-500"}>
                        {projectData[tab].icon}
                      </span>
                      <span className="text-sm tracking-tight">{tab}</span>
                    </div>
                    {activeTab === tab && (
                      <motion.div layoutId="activeArrow">
                        <ArrowRight size={18} />
                      </motion.div>
                    )}
                  </button>
                ))}
              </div>

              {/* Quality Compliance Badge */}
              <div className="mt-12 p-6 bg-slate-50 border border-slate-100 rounded-[2rem]">
                <div className="flex items-center gap-2 text-blue-600 mb-2">
                    <ShieldCheck size={18} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Quality Compliance</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed italic">
                  "Architecture: Clean. <br/>Documentation: Full. <br/>Support: Post-Delivery."
                </p>
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE: PROJECT FEED */}
          <div className="lg:w-2/3">
            <div className="space-y-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-3"
                >
                  {projectData[activeTab].projects.map((project, idx) => (
                    <motion.div 
                      key={project}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.08 }}
                      whileHover={{ x: 8, backgroundColor: "#f8fafc" }}
                      className="group p-6 bg-white border border-slate-100 rounded-2xl flex items-center gap-6 transition-all shadow-sm hover:shadow-md"
                    >
                      <span className="text-xs font-mono font-bold text-blue-400 group-hover:text-blue-600 transition-colors">
                        [ 0{idx + 1} ]
                      </span>
                      <h3 className="flex-1 font-bold text-slate-700 text-lg md:text-xl group-hover:text-slate-900 transition-colors">
                        {project}
                      </h3>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity text-blue-600">
                        <ArrowRight size={20} />
                      </div>
                    </motion.div>
                  ))}

                  {/* Call to Action Box */}
                  <motion.a 
                    href="#request"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="flex items-center justify-center gap-3 p-8 bg-blue-50 border border-blue-100 rounded-2xl text-blue-600 font-black uppercase tracking-widest text-xs hover:bg-blue-600 hover:text-white transition-all cursor-pointer group shadow-inner"
                  >
                    Launch a similar custom build <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </motion.a>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
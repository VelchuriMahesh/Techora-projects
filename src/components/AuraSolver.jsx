import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, BrainCircuit } from 'lucide-react';

const AURA_KNOWLEDGE = {
  brand_identity: {
    primary_name: "WayZen Tech",
    founder: "Mahesh Velchuri",
    titles: ["Founder", "Lead Architect", "CEO", "Software Engineer", "AI Researcher"],
    location: "Bengaluru (BTM), India",
    tagline: "Engineering the future of AI, Apps, and Full-Stack solutions.",
    core_mission: "Bridging the gap between complex academic research and scalable production software.",
    philosophy: ["Clean Architecture", "Research-Grade Precision", "Scalable Blueprints", "IP Protection"]
  },

  business_metrics: {
    experience: "2+ Years",
    successful_deliveries: "35+",
    success_rate: "100%",
    speed_optimization: "6-month complexity reduced to weeks",
    market_reach: "Global (BTM to Worldwide)"
  },

  technical_stack: {
    ai_ml: [
      "Python", "TensorFlow", "PyTorch", "Deep Learning", 
      "Computer Vision", "Model Deployment", "Neural Mapping", 
      "MLOps", "Explainable ML", "Ensemble Methods"
    ],
    app_development: [
      "Java", "Kotlin", "Swift", "Flutter", 
      "React Native", "Firebase", "App Store Deployment"
    ],
    full_stack_web: [
      "Next.js", "React", "Node.js", "Express", 
      "MongoDB", "SQL", "Cloud Hosting"
    ]
  },

  portfolio_projects: [
    { id: 1, title: "Machine Translation for Low-Resource Languages" },
    { id: 2, title: "DeepLip – Real-Time Lip Reading Framework" },
    { id: 3, title: "EEG-Based Emotional State Detection" },
    { id: 4, title: "Automatic Skin Cancer Detection (Lightweight)" },
    { id: 5, title: "Chronic Kidney Disease Prediction (Ensemble)" },
    { id: 6, title: "Explainable ML for Fetal Health (CTG)" },
    { id: 7, title: "Optimized Alzheimer’s Detection (MRI)" },
    { id: 8, title: "Named Entity Recognition (Medical Records)" }
  ],

  service_tiers: {
    academic_suite: {
      package_name: "B.Tech Elite / Wayzen Academic Suite",
      pricing: "₹5,000",
      includes: [
        "Full Source Code", "100+ Page Research Report", 
        "IEEE & Springer Research Papers", "Viva-ready PPT", 
        "Setup Guide", "Native Assets"
      ]
    },
    corporate_ad_tech: {
      focus: "Digital Media Dominance",
      platforms: ["Instagram", "Meta", "LinkedIn", "YouTube", "X.com", "TikTok"],
      features: ["Neural Behavioral Mapping", "High-frequency Ad Delivery", "ROI Mastery Dashboard"]
    },
    hiring_programs: [
      "Software Engineer / AI Researcher (Full Time 2024-2026)",
      "Earn While You Learn (Part Time 3rd & 4th Year)"
    ]
  },

  contact_onboarding: {
    email: "velchurimahesh77@gmail.com",
    phone: "+91 93987 24704",
    socials: ["LinkedIn", "GitHub"],
    support_speed: "< 2 Hours via WhatsApp",
    onboarding_requirements: [
      "Full Name", "Email", "WhatsApp Number", 
      "Company/College", "Project Category", 
      "Target Deadline", "Project Brief", "Budget"
    ]
  },

  keywords: [
    "Problem Solver", "Expertly Crafted Code", "Production-ready", 
    "High-performance digital products", "Technical Mastery", 
    "Digital Media Dominance", "Algorithmic Data Targeting", 
    "Multi-platform Omnipresence", "Technical Onboarding", 
    "Secure Encryption", "Architecting Solutions"
  ]
};
export const AuraSolver = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'aura', text: "AURA Core Online. Systems synchronized. I am your technical architect. What is the problem statement today?" }
  ]);
  const chatEndRef = useRef(null);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const processQuery = (q) => {
    const query = q.toLowerCase();
    
    if (query.includes("price") || query.includes("cost") || query.includes("b.tech") || query.includes("academic") || query.includes("bundle")) 
      return `Package Info: ${AURA_KNOWLEDGE.academic}`;
    
    if (query.includes("project") || query.includes("work") || query.includes("done")) 
      return `Legacy Check: We have completed 35+ projects including: ${AURA_KNOWLEDGE.projects.slice(0, 4).join(", ")}... and more.`;
    
    if (query.includes("ai") || query.includes("stack") || query.includes("tech") || query.includes("python")) 
      return `Stack Specs: AI (${AURA_KNOWLEDGE.stack.ai}), Web (${AURA_KNOWLEDGE.stack.web}), and Mobile (${AURA_KNOWLEDGE.stack.app}).`;
    
    if (query.includes("mahesh") || query.includes("founder") || query.includes("who")) 
      return AURA_KNOWLEDGE.founder;

    if (query.includes("why") || query.includes("advantage") || query.includes("better")) 
      return AURA_KNOWLEDGE.why;

    if (query.includes("ads") || query.includes("dion")) 
      return AURA_KNOWLEDGE.partnership;

    if (query.includes("contact") || query.includes("phone") || query.includes("location") || query.includes("email")) 
      return AURA_KNOWLEDGE.contact;

    return "Analyzing input... I can provide architectural specs on our AI Research, Project Portfolios, Academic Bundles, or Founder Mahesh Velchuri's legacy. Please specify parameters.";
  };

  const handleAction = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { role: 'user', text: input }]);
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'aura', text: processQuery(input) }]);
    }, 600);
    setInput('');
  };

  return (
    <div className="fixed bottom-8 right-8 z-[500]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            className="mb-6 w-[380px] md:w-[450px] h-[650px] bg-slate-950/95 backdrop-blur-2xl rounded-[3rem] border border-blue-500/30 shadow-[0_0_80px_rgba(37,99,235,0.25)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-8 border-b border-blue-500/20 bg-gradient-to-br from-blue-600/20 to-transparent">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-600 rounded-2xl shadow-[0_0_15px_rgba(37,99,235,0.5)]">
                    <BrainCircuit className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-black tracking-widest text-lg uppercase italic">AURA Nexus</h3>
                    <p className="text-[10px] text-emerald-400 font-bold tracking-[0.3em] uppercase">WayZen Tech Intelligence Core</p>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-white transition">
                  <X size={28} />
                </button>
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide">
              {messages.map((msg, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={i}
                  className={`flex ${msg.role === 'aura' ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`max-w-[90%] p-5 rounded-[1.5rem] text-sm ${
                    msg.role === 'aura' 
                    ? 'bg-blue-600/10 text-blue-50 border border-blue-500/20 rounded-tl-none shadow-inner' 
                    : 'bg-blue-600 text-white rounded-tr-none font-medium shadow-lg'
                  }`}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Input Footer */}
            <div className="p-6 bg-slate-900/50 border-t border-blue-500/20">
              <div className="flex gap-3 bg-slate-800 rounded-2xl p-2 border border-slate-700 focus-within:border-blue-500 transition-all">
                <input 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAction()}
                  placeholder="Ask the Problem Solver..."
                  className="flex-1 bg-transparent border-none text-white text-sm px-4 focus:outline-none"
                />
                <button onClick={handleAction} className="bg-blue-600 text-white p-4 rounded-xl hover:bg-blue-400 transition-all active:scale-90">
                  <Send size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* THE BUTTON CORE */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-20 h-20 flex items-center justify-center group"
      >
        <div className="absolute inset-0 bg-blue-600 rounded-full blur-md opacity-20 group-hover:opacity-40 animate-pulse" />
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border-2 border-dashed border-blue-500/40 rounded-full"
        />
        <div className="relative z-10 w-16 h-16 bg-slate-950 rounded-full border border-blue-500/50 flex items-center justify-center shadow-2xl">
           <BrainCircuit size={32} className="text-blue-500 animate-pulse" />
        </div>
        
        {/* Floating Tag */}
        <div className="absolute right-full mr-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          <div className="bg-slate-900 text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] px-4 py-2 rounded-full border border-blue-500/30">
             Problem Solver Active
          </div>
        </div>
      </motion.button>
    </div>
  );
};
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, Sparkles, BrainCircuit, Terminal, Zap, ShieldCheck, Rocket } from 'lucide-react';
import { PaymentModal } from './PaymentModal';

const AURA_KNOWLEDGE = {
  identity: "Techora Projects: Engineering research-grade AI, scalable applications, and full-stack systems. We bridge the gap between advanced research and real-world deployment.",
  mission: "We deliver production-ready systems, not just prototypes. Clean, scalable, and deployment-ready code for ambitious founders, startups, and academic innovators.",
  hero: "Engineering the future of AI, Apps, and Full-Stack. Every solution is built with precision, performance, and long-term maintainability.",
  
  stack: {
    ai: "Python, TensorFlow, PyTorch. Architectures: CNNs, RNNs, Transformers, GNNs. We build inference-ready systems and MLOps pipelines.",
    app: "Native (Java, Kotlin, Swift) and Cross-Platform (Flutter, React Native). Full Firebase integration and Store deployment support.",
    web: "Next.js, React, Node.js, Express, MongoDB, and SQL. Secure cloud hosting and high-performance backends."
  },

  PaymentModal:"The B.Tech Final Year Execution Bundle is priced at ₹15,000, discounted from ₹20,000 as part of our startup offer This includes full source code, IEEE/Springer-format research paper, 100+ page documentation, and one-on-one viva preparation.",


  legacy: "2+ Years of Excellence. 20+ Projects Completed. Expertise in Healthcare, Finance, Agriculture, Computer Vision, and Remote Sensing.",
  
  founder: "Mahesh Velchuri is the Founder & Lead Architect of Techora Projects, with 2+ years of hands-on experience in Deep Learning, Computer Vision, and Full-Stack Engineering. Based in Bengaluru, he specializes in transforming complex research ideas into scalable, production-ready software systems, with a strong focus on clean architecture, real deployment, and long-term maintainability.",
  
  projects: [
    "Machine Translation (Transformers) for Low-Resource Languages",
    "DeepLip: Real-Time Lip Reading Framework",
    "EEG-Based Emotional State Detection (Hybrid Deep Neural Architectures)",
    "Automatic Skin Cancer Detection (Lightweight Deep Learning)",
    "Chronic Kidney Disease Prediction (CNN, LSTM, Ensemble Models)",
    "Explainable ML for Fetal Health Classification (CTG Data)",
    "Alzheimer’s Detection (EfficientNet on MRI Scans)",
    "Named Entity Recognition (NER) in Medical Records",
    "Satellite Intelligence: Forest Fire & Flood Risk Detection",
    "Smart Navigation for Visually Impaired",
    "Suryawave Vision AI Pro (suryawave.me)"
  ],

  academic: "B.Tech Final Year Complete Solution (₹15,000). Includes: Source Code, Research Paper (IEEE/Springer), Professional PPT, 100+ page Document (SRS/Design/Testing), and 1-on-1 Explanation.",
  
  partnership: "DionGroups Partnership: Digital Advertising Solutions, precise targeting, and ROI tracking. Official Site: www.diongroups.com.",
  
  why: "Rapid Deployment (weeks, not months), True Customization (No templates), Clean Code Architecture, and Dedicated Post-Delivery Support.",
  
  contact: "Phone/WhatsApp: +91 83104 74966. Email: velchurimahesh77@gmail.com. Location: BTM 1st Stage, Bengaluru."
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
    
    if (query.includes("price") || query.includes("cost") || query.includes("b.tech") || query.includes("academic")) 
      return `Our Academic Bundle (₹15,000) includes: ${AURA_KNOWLEDGE.academic}. We also offer Cloud Deployment on AWS/Azure/Vercel.`;
    
    if (query.includes("project") || query.includes("work") || query.includes("done")) 
      return `Recent high-complexity deliveries include: ${AURA_KNOWLEDGE.projects.slice(0, 4).join(", ")}... and more. Every project follows clean architecture standards.`;
    
    if (query.includes("ai") || query.includes("stack") || query.includes("tech") || query.includes("python")) 
      return `Technical Stack: AI (${AURA_KNOWLEDGE.stack.ai}), Web (${AURA_KNOWLEDGE.stack.web}), and Mobile (${AURA_KNOWLEDGE.stack.app}). We focus on inference-ready production systems.`;
    
    if (query.includes("mahesh") || query.includes("founder") || query.includes("who")) 
      return AURA_KNOWLEDGE.founder;

    if (query.includes("why") || query.includes("advantage") || query.includes("better")) 
      return AURA_KNOWLEDGE.why;

    if (query.includes("ads") || query.includes("dion")) 
      return AURA_KNOWLEDGE.partnership;

    if (query.includes("contact") || query.includes("phone") || query.includes("location") || query.includes("email")) 
      return AURA_KNOWLEDGE.contact;

    return "Awaiting valid parameters. I can provide details on our AI Research, Full-Stack Architecture, Academic Packages (₹15K), or the technical legacy of Founder Mahesh Velchuri. What do you require?";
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
                    <p className="text-[10px] text-emerald-400 font-bold tracking-[0.3em] uppercase">Techora Intelligence Core</p>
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
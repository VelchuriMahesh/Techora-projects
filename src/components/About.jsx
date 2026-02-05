import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone, ExternalLink, Code2 } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* LEFT SIDE: TEXT CONTENT */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              <Code2 size={14} /> Founder & Lead Architect
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
              I'm <span className="text-blue-600">Mahesh Velchuri</span>, <br/>
              Building the Future of AI.
            </h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              With over 2 years of hands-on experience in <b>Deep Learning, Computer Vision, and Full-Stack Engineering</b>, I founded Techora Projects to bridge the gap between complex academic research and scalable production software. 
              <br/><br/>
              Based in the tech-hub of <b>Bengaluru</b>, I specialize in transforming ambitious ideas into high-performance digital products, ensuring clean architecture and research-grade precision in every line of code.
            </p>

            {/* Social & Contact Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              <a href="mailto:velchurimahesh77@gmail.com" className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 hover:bg-blue-50 transition-colors group">
                <Mail className="text-slate-400 group-hover:text-blue-600" size={20} />
                <span className="text-sm font-medium text-slate-700">velchurimahesh77@gmail.com</span>
              </a>
              <a href="tel:+919398724704" className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 hover:bg-blue-50 transition-colors group">
                <Phone className="text-slate-400 group-hover:text-blue-600" size={20} />
                <span className="text-sm font-medium text-slate-700">+91 93987 24704</span>
              </a>
            </div>

            {/* Social Buttons */}
            <div className="flex flex-wrap gap-4">
              <a 
                href="https://www.linkedin.com/in/velchuri-mahesh" 
                target="_blank" rel="noreferrer"
                className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-600 transition shadow-lg"
              >
                LinkedIn <Linkedin size={18} />
              </a>
              <a 
                href="https://github.com/VelchuriMahesh" 
                target="_blank" rel="noreferrer"
                className="flex items-center gap-2 border-2 border-slate-200 text-slate-700 px-6 py-3 rounded-xl font-bold hover:bg-slate-50 transition"
              >
                GitHub <Github size={18} />
              </a>
            </div>
          </motion.div>

          {/* RIGHT SIDE: ADVANCED ANIMATED IMAGE */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex-1 relative"
          >
            {/* Animated Background Rings */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-2 border-dashed border-blue-100 rounded-[3rem]"
            />
            
            {/* Main Image Container */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 p-4"
            >
              <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
                {/* 
                   REPLACE THE SRC BELOW WITH YOUR ACTUAL IMAGE PATH 
                   Example: src="/images/mahesh.jpg"
                */}
                <img 
                  src="about.jpg" 
                  alt="Mahesh Velchuri" 
                  className="w-full h-[500px] object-cover hover:scale-110 transition-transform duration-700"
                />
                
                {/* Overlay Badge */}
                <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl">
                    <p className="text-blue-600 font-black text-xl italic uppercase tracking-tighter">Founder & CEO</p>
                    <div className="flex items-center justify-between mt-2">
                        <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Techora Projects</span>
                        <ExternalLink size={14} className="text-slate-400" />
                    </div>
                </div>
              </div>
            </motion.div>
            

            {/* Decorative Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-400/10 blur-[100px] -z-10 rounded-full" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};
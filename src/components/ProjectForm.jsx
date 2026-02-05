import React from 'react';
import { useForm } from 'react-hook-form';
import { 
  MessageSquare, ClipboardList, Sparkles, ArrowRight, 
  ShieldCheck, Smartphone, Cpu, GraduationCap, Zap 
} from 'lucide-react';
import { motion } from 'framer-motion';

export const ProjectForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  
  const MY_WHATSAPP_NUMBER = "918310474966";

  const onSubmit = (data) => {
    // Constructing a detailed WhatsApp message
    const message = `*New Technical Request - Techora Projects*%0A` +
                    `----------------------------%0A` +
                    `*Name:* ${data.name}%0A` +
                    `*Email:* ${data.email}%0A` +
                    `*WhatsApp:* ${data.whatsapp}%0A` +
                    `*Org/College:* ${data.org}%0A` +
                    `*Category:* ${data.type}%0A` +
                    `*Deadline:* ${data.deadline}%0A` +
                    `*Budget:* ${data.budget}%0A` +
                    `*Brief:* ${data.message}%0A` +
                    `----------------------------`;
    
    window.open(`https://wa.me/${MY_WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="request" className="relative px-6 py-24 bg-white overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-50 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-indigo-50 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* LEFT: STRATEGIC INFO */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-8"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-xs font-black uppercase tracking-widest">
              <Sparkles size={14} /> Technical Onboarding
            </motion.div>
            
            <motion.h2 variants={itemVariants} className="text-5xl md:text-6xl font-black text-slate-900 leading-[1.05] tracking-tighter">
              Let's build your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Masterpiece.
              </span>
            </motion.h2>
            
            <motion.p variants={itemVariants} className="text-slate-500 text-lg leading-relaxed max-w-md">
              Whether it’s a high-complexity AI model or a production-ready mobile ecosystem, our technical team is ready to architect your success.
            </motion.p>

            {/* QUICK FEATURES */}
            <motion.div variants={itemVariants} className="space-y-4">
              {[
                { icon: <Zap size={18} />, text: "Direct communication with Lead Architect" },
                { icon: <ShieldCheck size={18} />, text: "Strict IP protection & Clean code standards" },
                { icon: <Cpu size={18} />, text: "Scalable architectural blueprints" }
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-600 font-medium text-sm">
                  <div className="text-blue-500">{feature.icon}</div>
                  {feature.text}
                </div>
              ))}
            </motion.div>

            {/* FORMAL GOOGLE FORM BOX */}
            <motion.a 
              href="https://docs.google.com/forms/d/e/1FAIpQLSewwTImAASXXwVQDWF-2wIn21j4G7Pxsi-y6sqH1JSJjnRXjg/viewform"
              target="_blank"
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="block group p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-500"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200">
                  <ClipboardList size={24} />
                </div>
                <div className="text-[10px] font-black uppercase tracking-widest text-indigo-500 bg-indigo-50 px-3 py-1 rounded-lg">Official Path</div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Academic / Corporate Form</h3>
              <p className="text-slate-500 text-sm mb-4 leading-relaxed">Prefer a formal documentation process? Submit your SRS and research requirements via our Google Form.</p>
              <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
                Start Formal Request <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.a>
          </motion.div>

          {/* RIGHT: INTERACTIVE WHATSAPP FORM */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 w-full"
          >
            <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.06)] border border-slate-100">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                  <Smartphone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Direct WhatsApp Onboarding</h4>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Typical Response: &lt; 2 Hours</p>
                </div>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                  <input {...register("name", { required: true })} placeholder="Mahesh Velchuri" className="w-full p-4 bg-slate-50 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-500/5 border-2 border-transparent focus:border-blue-500/20 outline-none transition-all" />
                </div>
                
                {/* Email */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
                  <input {...register("email", { required: true })} type="email" placeholder="velchuri@example.com" className="w-full p-4 bg-slate-50 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-500/5 border-2 border-transparent focus:border-blue-500/20 outline-none transition-all" />
                </div>

                {/* WhatsApp Number */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">WhatsApp Number</label>
                  <input {...register("whatsapp", { required: true })} placeholder="+91 00000 00000" className="w-full p-4 bg-slate-50 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-500/5 border-2 border-transparent focus:border-blue-500/20 outline-none transition-all" />
                </div>

                {/* Organization */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Company / College</label>
                  <input {...register("org")} placeholder="Techora University" className="w-full p-4 bg-slate-50 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-500/5 border-2 border-transparent focus:border-blue-500/20 outline-none transition-all" />
                </div>

                {/* Category */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Project Category</label>
                  <select {...register("type")} className="w-full p-4 bg-slate-50 rounded-2xl focus:bg-white border-2 border-transparent focus:border-blue-500/20 outline-none appearance-none cursor-pointer">
                    <option value="AI & Deep Learning">AI & Deep Learning</option>
                    <option value="Final Year Package (15K)">B.Tech Final Year (15K)</option>
                    <option value="Mobile App Development">Mobile App Dev</option>
                    <option value="Full Stack Web">Full Stack Web</option>
                    <option value="Ads & Digital Growth">Ads & Digital Growth</option>
                  </select>
                </div>

                {/* Deadline */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Target Deadline</label>
                  <input {...register("deadline")} type="date" className="w-full p-4 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-blue-500/20 outline-none" />
                </div>

                {/* Description */}
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Project Brief / Message</label>
                  <textarea {...register("message")} rows="3" placeholder="Tell us about the problem you want to solve..." className="w-full p-4 bg-slate-50 rounded-2xl focus:bg-white border-2 border-transparent focus:border-blue-500/20 outline-none resize-none" />
                </div>

                {/* Budget */}
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Estimated Budget (Optional)</label>
                  <input {...register("budget")} placeholder="e.g. ₹20,000 - ₹50,000" className="w-full p-4 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-blue-500/20 outline-none" />
                </div>
                
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="md:col-span-2 mt-6 bg-slate-900 text-white p-5 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-blue-600 transition-all shadow-2xl shadow-blue-200"
                >
                  Initiate WhatsApp Onboarding <MessageSquare size={18} />
                </motion.button>

                <div className="md:col-span-2 flex items-center justify-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest pt-4">
                  <ShieldCheck size={14} className="text-emerald-500" /> Secure Encryption Active
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
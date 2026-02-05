import React from 'react';
import { Zap, Settings2, FileCode2, LifeBuoy, ShieldCheck } from 'lucide-react';

const TrustCard = ({ icon: Icon, title, desc }) => (
  <div className="p-6 bg-slate-50 rounded-2xl border border-transparent hover:border-blue-200 hover:bg-white transition-all duration-300 group">
    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold mb-2 text-slate-900">{title}</h3>
    <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
  </div>
);

export const TrustSection = () => {
  const advantages = [
    {
      icon: Zap,
      title: "Rapid Deployment",
      desc: "We prioritize your timeline. Our agile development process ensures your project goes from concept to launch in weeks, not months."
    },
    {
      icon: Settings2,
      title: "True Customization",
      desc: "No 'cookie-cutter' templates. Every feature is built specifically to solve your unique business or academic challenges."
    },
    {
      icon: FileCode2,
      title: "Clean Code Architecture",
      desc: "We deliver industry-standard, well-documented code that is easy to read, maintain, and scale as your user base grows."
    },
    {
      icon: LifeBuoy,
      title: "Post-Delivery Support",
      desc: "We don't vanish after deployment. We provide dedicated support windows to ensure your project stays updated and bug-free."
    }
  ];

  return (
    <section className="px-6 py-24 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-blue-600 font-bold uppercase tracking-widest text-xs mb-3">
            <ShieldCheck size={16} /> Why Choose Techora Projects?
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            Built for reliability. <br/> Designed for <span className="text-blue-600">Growth.</span>
          </h2>
        </div>
        <p className="text-slate-500 max-w-sm text-lg italic border-l-4 border-blue-600 pl-4">
          "We focus on real technical advantages, ensuring your investment delivers long-term value."
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {advantages.map((adv, index) => (
          <TrustCard key={index} {...adv} />
        ))}
      </div>
    </section>
  );
};
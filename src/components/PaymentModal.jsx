import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Smartphone, ShieldCheck, ReceiptText } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export const PaymentModal = ({ isOpen, onClose, amount, upiId }) => {
  // UPI Deep Link for QR and Mobile Apps
  const upiLink = `upi://pay?pa=${upiId}&pn=Techora%20Projects&am=${amount}&cu=INR`;
  
  // WhatsApp Link for Bill Verification
  const WHATSAPP_NUMBER = "918310474966";
  const verificationMessage = `I%20have%20completed%20the%20payment%20of%20₹${amount}%20for%20the%20B.Tech%20Academic%20Package.%20Please%20find%20my%20payment/bill%20details%20attached.`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${verificationMessage}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(upiId);
    alert("UPI ID Copied to Clipboard!");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[600] flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/90 backdrop-blur-md"
          />
          
          {/* Modal Card */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 30 }}
            className="relative w-full max-w-md bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-white/20"
          >
            {/* Dark Header */}
            <div className="p-8 bg-slate-900 text-white relative">
              <div className="flex justify-between items-start relative z-10">
                <div>
                  <h3 className="text-2xl font-black italic tracking-tighter text-blue-400">SECURE CHECKOUT</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em] mt-1">Techora Payment Gateway</p>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition text-slate-400">
                  <X size={24}/>
                </button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 blur-[60px]" />
            </div>

            <div className="p-10 text-center">
              {/* Amount Display */}
              <div className="mb-8">
                <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-2">Final Settlement Amount</p>
                <h2 className="text-6xl font-black text-slate-900 tracking-tighter">₹{amount}</h2>
              </div>

              {/* QR Code Container */}
              <div className="bg-slate-50 p-8 rounded-[2.5rem] border-2 border-dashed border-slate-200 inline-block mb-8 relative group">
                <QRCodeSVG value={upiLink} size={180} includeMargin={true} />
                <div className="absolute inset-0 flex items-center justify-center bg-white/95 opacity-0 group-hover:opacity-100 transition-opacity rounded-[2.5rem] p-6">
                    <p className="text-xs font-bold text-slate-900 leading-relaxed">Scan using any UPI App (GPay, PhonePe, Paytm)</p>
                </div>
              </div>

              {/* UPI ID Row */}
              <div className="flex items-center justify-between p-5 bg-slate-100 rounded-2xl mb-8 border border-slate-200/50">
                <div className="text-left">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Merchant UPI ID</p>
                  <p className="text-sm font-bold text-slate-800 tracking-tight">{upiId}</p>
                </div>
                <button onClick={copyToClipboard} className="bg-white shadow-sm text-blue-600 p-3 rounded-xl hover:bg-blue-600 hover:text-white transition-all">
                  <Copy size={20} />
                </button>
              </div>

              {/* Pay via App Button (Visible on Mobile) */}
              <div className="md:hidden mb-4">
                <a href={upiLink} className="flex items-center justify-center gap-3 bg-blue-600 text-white p-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-700 shadow-xl shadow-blue-200 transition-all">
                  <Smartphone size={20} /> Pay via UPI App
                </a>
              </div>

              {/* WHATSAPP VERIFICATION LINK */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 justify-center text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-4">
                  <ShieldCheck size={14} /> Secure Encryption Active
                </div>
                
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-3 bg-slate-900 text-white p-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-emerald-600 shadow-2xl transition-all group"
                >
                  <ReceiptText size={20} className="group-hover:scale-110 transition-transform" /> 
                  Share Bill Details via WhatsApp
                </a>
                
                <p className="text-[10px] text-slate-400 font-medium leading-relaxed uppercase tracking-tighter">
                  Mandatory: Please send a screenshot of the transaction for instant project allocation.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
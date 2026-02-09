import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Copy, Smartphone, ShieldCheck, Zap, ArrowRight, CheckCircle2, 
  Plus, Minus, Printer, Lock, Fingerprint, 
  Trophy, Mail, ChevronRight, User, Loader2
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useReactToPrint } from 'react-to-print';
import emailjs from '@emailjs/browser';

// --- RECEIPT TEMPLATE ---
const ReceiptTemplate = React.forwardRef(({ amount, transactionId, date, name }, ref) => (
  <div ref={ref} className="p-16 bg-white text-slate-900 w-[850px] font-sans relative overflow-hidden">
    <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none rotate-[-35deg]">
        <h1 className="text-[12rem] font-black italic">WAYZEN</h1>
    </div>
    <div className="relative z-10 border-[10px] border-double border-slate-100 p-12">
      <div className="flex justify-between items-center mb-16">
        <div>
          <h1 className="text-5xl font-black tracking-tighter uppercase italic">Wayzen<span className="text-blue-600">Tech</span></h1>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.6em] mt-2">Official Digital Asset Certification</p>
        </div>
        <div className="bg-slate-900 p-5 rounded-2xl text-white shadow-2xl">
            <Trophy size={40} />
        </div>
      </div>
      <div className="mb-12">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Issued To</p>
          <p className="text-2xl font-black italic uppercase tracking-tighter">{name}</p>
      </div>
      <div className="grid grid-cols-2 gap-12 mb-16">
        <div className="space-y-6">
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Authenticated UTR</p>
                <p className="text-sm font-mono font-bold text-blue-600 break-all uppercase">{transactionId}</p>
            </div>
            <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Verification Date</p>
                <p className="font-bold text-lg">{date}</p>
            </div>
        </div>
        <div className="bg-slate-900 text-white p-10 rounded-[2.5rem] flex flex-col justify-center text-center shadow-2xl">
            <p className="text-blue-400 font-black uppercase text-[10px] tracking-[0.4em] mb-2">Total Paid Amount</p>
            <h2 className="text-6xl font-black italic tracking-tighter">₹{amount}.00</h2>
        </div>
      </div>
      <div className="flex justify-between items-end pt-12 border-t border-slate-100">
        <p className="text-[9px] text-slate-400 font-bold max-w-[200px] leading-relaxed uppercase">Manual Verification Complete. Wayzen Tech India.</p>
        <div className="text-right">
          <p className="text-xs font-black uppercase tracking-widest">Authorized Auditor</p>
          <p className="text-[10px] font-bold text-blue-600 uppercase tracking-tighter">Verified Digitally</p>
        </div>
      </div>
    </div>
  </div>
));

export const PaymentModal = ({ isOpen, onClose, upiId }) => {
  const [amount, setAmount] = useState(1000);
  const [step, setStep] = useState('info'); 
  const [utr, setUtr] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [unlockCode, setUnlockCode] = useState('');
  const [isSending, setIsSending] = useState(false);
  
  const MASTER_KEY = "WAYZEN77"; 
  const contentRef = useRef(null);
  const reactToPrintFn = useReactToPrint({ contentRef });

  // --- CLEANED EMAILJS FUNCTION ---
  const sendNotification = async () => {
    if (utr.length < 12) return alert("Enter 12-digit UTR");
    setIsSending(true);

    const templateParams = {
        from_name: name,
        from_email: email,
        utr_number: utr,
        amount_paid: amount,
        to_email: 'wayzentech@gmail.com', 
    };

    try {
        // REPLACE THESE THREE STRINGS WITH YOUR ACTUAL KEYS FROM EMAILJS
        await emailjs.send(
            'service_xxxxxxx', // Your Service ID
            'template_xxxxxxx', // Your Template ID
            templateParams, 
            'your_public_key'   // Your Public Key
        );

        setStep('await'); 
    } catch (error) {
        console.error("FAILED...", error);
        alert("Email Service Error. Please check your internet or try again.");
    } finally {
        setIsSending(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 bg-slate-900/40 backdrop-blur-md" />
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative w-full max-w-[420px] bg-white rounded-[3rem] shadow-2xl p-10 overflow-hidden">
            
            {/* STEP 0: USER INFO */}
            {step === 'info' && (
                <div className="space-y-6">
                    <div className="text-center">
                        <User className="mx-auto text-blue-600 mb-4" size={40} />
                        <h3 className="text-2xl font-black uppercase italic tracking-tighter">Your Details</h3>
                    </div>
                    <input type="text" placeholder="Full Name" value={name} onChange={(e)=>setName(e.target.value)} className="w-full p-4 bg-slate-50 rounded-xl border-none outline-none font-bold text-sm" />
                    <input type="email" placeholder="Gmail Address" value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full p-4 bg-slate-50 rounded-xl border-none outline-none font-bold text-sm" />
                    <button onClick={()=>name && email ? setStep('pay') : alert("Fill all fields")} className="w-full bg-blue-600 text-white py-4 rounded-xl font-black uppercase tracking-widest text-xs">Continue to Payment</button>
                </div>
            )}

            {/* STEP 1: SCANNER */}
            {step === 'pay' && (
                <div className="space-y-6 text-center">
                    <div className="flex items-center justify-center gap-4">
                        <button onClick={()=>setAmount(Math.max(1000, amount-1000))} className="p-2 bg-slate-100 rounded-lg"><Minus size={16}/></button>
                        <h2 className="text-5xl font-black italic">₹{amount}</h2>
                        <button onClick={()=>setAmount(amount+1000)} className="p-2 bg-blue-600 text-white rounded-lg"><Plus size={16}/></button>
                    </div>
                    <div className="p-4 bg-white shadow-xl rounded-3xl inline-block border border-slate-50">
                        <QRCodeSVG value={`upi://pay?pa=${upiId}&pn=WayzenTech&am=${amount}&cu=INR`} size={160} />
                    </div>
                    <div className="bg-emerald-50 p-3 rounded-xl flex items-center justify-center gap-2 text-emerald-700 text-[10px] font-black uppercase tracking-widest">
                        <ShieldCheck size={14}/> One-Time Secure Payment
                    </div>
                    <button onClick={()=>setStep('utr')} className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs">I have Paid</button>
                </div>
            )}

            {/* STEP 2: UTR & EMAILJS TRIGGER */}
            {step === 'utr' && (
                <div className="space-y-6 text-center">
                    <Fingerprint className="mx-auto text-blue-600" size={40} />
                    <h3 className="text-xl font-black uppercase italic">Enter UTR</h3>
                    <input type="number" placeholder="12 Digit Transaction ID" value={utr} onChange={(e)=>setUtr(e.target.value)} className="w-full p-5 bg-slate-50 rounded-2xl text-center text-2xl font-black outline-none" />
                    <button 
                        onClick={sendNotification} 
                        disabled={isSending || utr.length < 12}
                        className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2"
                    >
                        {isSending ? <Loader2 className="animate-spin" /> : "Verify & Notify Team"}
                    </button>
                </div>
            )}

            {/* STEP 3: AWAITING GMAIL KEY */}
            {step === 'await' && (
                <div className="space-y-6 text-center">
                    <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100">
                        <Mail className="mx-auto text-amber-600 mb-3" size={32} />
                        <p className="text-xs font-bold text-slate-600 leading-relaxed uppercase">
                            Notification sent to <span className="text-blue-600">wayzentech@gmail.com</span>.<br/>
                            We are verifying UTR: #{utr}.<br/>
                            Check your email for the <span className="underline">Unlock Key</span>.
                        </p>
                    </div>
                    <input type="text" placeholder="ENTER UNLOCK KEY" value={unlockCode} onChange={(e)=>setUnlockCode(e.target.value)} className="w-full p-5 bg-slate-50 rounded-2xl text-center text-3xl font-black uppercase outline-none" />
                    <button onClick={()=>unlockCode === MASTER_KEY ? setStep('success') : alert("Invalid Key")} className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs">Unlock Assets</button>
                </div>
            )}

            {/* STEP 4: SUCCESS */}
            {step === 'success' && (
                <div className="text-center space-y-6">
                    <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-inner"><CheckCircle2 size={40}/></div>
                    <h3 className="text-3xl font-black uppercase italic">Verified</h3>
                    <button onClick={reactToPrintFn} className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2">
                        <Printer size={18} /> Print Receipt
                    </button>
                    <button onClick={onClose} className="text-slate-400 font-bold uppercase text-[10px]">Finish</button>
                </div>
            )}

          </motion.div>
          <div style={{ display: "none" }}>
            <ReceiptTemplate ref={contentRef} amount={amount} transactionId={utr} name={name} date={new Date().toLocaleDateString()} />
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
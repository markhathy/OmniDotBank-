import { useState } from 'react';
import { motion } from 'motion/react';
import { useProfile } from '../hooks/useProfile.ts';
import { BANKS } from '../constants.ts';
import { formatCurrency, generateReference } from '../lib/utils.ts';
import { ArrowLeft, Search, Building2, Send, CheckCircle2, XCircle } from 'lucide-react';
import { addDoc, collection, doc, updateDoc, increment } from 'firebase/firestore';
import { auth, db } from '../lib/firebase.ts';
import { useNavigate } from 'react-router-dom';

export default function Transfer() {
  const navigate = useNavigate();
  const { profile } = useProfile();
  const [step, setStep] = useState(1);
  const [bank, setBank] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTransfer = async () => {
    if (!profile) return;
    const numAmount = parseFloat(amount);
    
    if (numAmount > profile.balance) {
      setError('Insufficient funds');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const reference = generateReference();
      const transactionData = {
        amount: numAmount,
        type: 'transfer',
        status: 'success',
        date: new Date().toISOString(),
        reference,
        senderId: auth.currentUser?.uid,
        sender: {
          name: profile.displayName,
          accountNumber: profile.accountNumber,
          bank: 'OmniDotBank'
        },
        receiver: {
          name: 'Recipient User', // Dummy for simulation
          accountNumber,
          bank
        },
        description,
        category: 'Transfer'
      };

      // 1. Create transaction record
      await addDoc(collection(db, 'transactions'), transactionData);
      
      // 2. Update user balance
      await updateDoc(doc(db, 'users', profile.uid), {
        balance: increment(-numAmount)
      });

      setStep(3);
    } catch (err) {
      console.error(err);
      setError('Transaction failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      {step === 1 && (
        <motion.div 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="space-y-6"
        >
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-200 space-y-6">
             <div className="space-y-2">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Destination Bank</label>
               <div className="relative">
                 <select 
                   value={bank}
                   onChange={(e) => setBank(e.target.value)}
                   className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-slate-900 font-bold focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-300 transition-all appearance-none outline-none"
                 >
                   <option value="">Choose an institution...</option>
                   {BANKS.map(b => <option key={b} value={b}>{b}</option>)}
                 </select>
                 <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
               </div>
             </div>

             <div className="space-y-2">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Account Number</label>
               <input 
                 type="number"
                 placeholder="0000000000"
                 value={accountNumber}
                 onChange={(e) => setAccountNumber(e.target.value)}
                 className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-slate-900 font-mono font-bold text-lg focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-300 transition-all outline-none"
               />
             </div>

             {accountNumber.length === 10 && (
               <motion.div 
                 initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                 className="p-5 bg-emerald-50 rounded-3xl flex items-center gap-4 text-emerald-700 border border-emerald-100"
               >
                 <div className="w-10 h-10 bg-emerald-500 rounded-2xl flex items-center justify-center text-slate-900 shadow-sm shadow-emerald-500/20">
                   <Building2 size={20} />
                 </div>
                 <div>
                   <p className="font-black text-sm uppercase tracking-tight">Adekunle Tunde</p>
                   <p className="text-[10px] font-bold opacity-70 uppercase tracking-widest">Verified Recipient</p>
                 </div>
               </motion.div>
             )}
          </div>

          <button 
            disabled={!bank || accountNumber.length !== 10}
            onClick={() => setStep(2)}
            className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-100 disabled:text-slate-300 text-white font-black py-5 rounded-[2rem] shadow-2xl shadow-slate-900/10 transition-all flex items-center justify-center gap-3 active:scale-95 border-b-4 border-slate-700"
          >
            Initiate Protocol
            <Send size={20} className="text-emerald-400" />
          </button>
        </motion.div>
      )}

      {step === 2 && (
        <motion.div 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="space-y-6"
        >
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-200 space-y-8">
             <div className="text-center bg-slate-50 p-6 rounded-[2rem] border border-slate-100">
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.25em] mb-2">Transmitting To</p>
                <h3 className="text-xl font-black text-slate-900 italic underline decoration-emerald-500 underline-offset-4">Adekunle Tunde</h3>
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-2">{bank} • {accountNumber}</p>
             </div>

             <div className="space-y-2">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Asset Quantity</label>
               <div className="relative">
                 <span className="absolute left-5 top-1/2 -translate-y-1/2 font-black text-slate-400 text-xl italic">₦</span>
                 <input 
                   type="number"
                   placeholder="0.00"
                   value={amount}
                   onChange={(e) => setAmount(e.target.value)}
                   className="w-full bg-slate-50 border border-slate-100 rounded-3xl p-6 pl-12 text-slate-900 font-black text-3xl italic tracking-tighter focus:ring-8 focus:ring-emerald-500/5 focus:border-emerald-300 transition-all outline-none"
                 />
               </div>
               <div className="flex justify-between px-1">
                 <p className="text-[9px] font-black text-slate-400 uppercase">Available: {formatCurrency(profile?.balance || 0)}</p>
                 <button onClick={() => setAmount(profile?.balance.toString() || '0')} className="text-[9px] font-black text-emerald-600 uppercase hover:underline">Max Assets</button>
               </div>
             </div>

             <div className="space-y-2">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Transfer Logic (Narration)</label>
               <textarea 
                 placeholder="Enter secure message..."
                 value={description}
                 onChange={(e) => setDescription(e.target.value)}
                 className="w-full bg-slate-50 border border-slate-100 rounded-[2rem] p-5 text-slate-900 font-bold text-sm focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-300 transition-all outline-none resize-none h-24"
               />
             </div>

             {error && (
               <div className="flex items-center gap-3 text-red-600 text-xs font-black p-4 bg-red-50 rounded-2xl border border-red-100 uppercase tracking-tight">
                 <XCircle size={18} />
                 <span>{error}</span>
               </div>
             )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => setStep(1)}
              className="bg-white text-slate-900 font-black py-5 rounded-[2rem] border border-slate-200 shadow-sm transition-all active:scale-95 uppercase text-xs tracking-widest hover:bg-slate-50"
            >
              Cancel
            </button>
            <button 
              disabled={!amount || loading}
              onClick={handleTransfer}
              className="bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-100 disabled:text-slate-300 text-slate-900 font-black py-5 rounded-[2rem] shadow-2xl shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 active:scale-95 border-b-4 border-emerald-600"
            >
              {loading ? 'Transmitting...' : 'Execute'}
            </button>
          </div>
        </motion.div>
      )}

      {step === 3 && (
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center space-y-10 pt-10"
        >
          <div className="relative inline-block">
            <div className="w-28 h-28 bg-emerald-500 rounded-[3rem] flex items-center justify-center text-slate-900 mb-6 mx-auto shadow-2xl shadow-emerald-500/40 relative z-10 border-4 border-white">
              <CheckCircle2 size={56} />
            </div>
            <motion.div 
              animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.1, 0.3] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute inset-0 bg-emerald-500 rounded-[3rem] -z-0"
            />
          </div>

          <div className="space-y-3 px-4">
            <h2 className="text-4xl font-black text-slate-900 italic tracking-tighter">Asset Dispatched!</h2>
            <p className="text-slate-500 font-bold">Transfer of <span className="text-slate-900 font-black">{formatCurrency(parseFloat(amount))}</span> to <span className="text-slate-900 font-black">Adekunle Tunde</span> was successfully processed by OmniDot Network.</p>
          </div>

          <div className="space-y-4 px-6">
            <button 
              onClick={() => navigate('/transactions')}
              className="w-full bg-slate-900 text-white font-black py-5 rounded-[2rem] shadow-2xl shadow-slate-900/20 transition-all active:scale-95 border-b-4 border-slate-700 uppercase text-sm tracking-widest"
            >
              Extract QR Proof
            </button>
            <button 
              onClick={() => navigate('/')}
              className="w-full bg-white text-slate-900 font-black py-5 rounded-[2rem] border border-slate-200 shadow-sm transition-all active:scale-95 uppercase text-xs tracking-widest hover:bg-slate-50"
            >
              Back to Command
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

import { ChevronDown } from 'lucide-react';

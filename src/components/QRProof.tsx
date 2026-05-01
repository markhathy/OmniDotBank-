import { motion } from 'motion/react';
import { QRCodeSVG } from 'qrcode.react';
import { Transaction } from '../types.ts';
import { formatCurrency } from '../lib/utils.ts';
import { Calendar, Receipt, User, Building2, CheckCircle2 } from 'lucide-react';

interface QRProofProps {
  transaction: Transaction;
}

export default function QRProof({ transaction }: QRProofProps) {
  // Data for QR verification
  const qrData = JSON.stringify({
    id: transaction.id,
    ref: transaction.reference,
    amt: transaction.amount,
    from: transaction.sender.accountNumber,
    to: transaction.receiver.accountNumber,
    date: transaction.date,
    issuer: 'OmniDotBank'
  });

  return (
    <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-900/20 border border-slate-800 text-white">
      <div className="p-8 text-center relative border-b border-slate-800/50">
        <div className="absolute top-4 left-6 py-1 px-3 bg-emerald-500 rounded-full text-[9px] font-black uppercase tracking-tighter text-slate-900">
          Authentic Receipt
        </div>
        <CheckCircle2 className="mx-auto mb-4 text-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.3)]" size={48} />
        <h3 className="text-2xl font-black italic tracking-tighter">Transaction Proof</h3>
        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.25em] mt-1">Verified Digital Asset Transfer</p>
      </div>

      <div className="p-8 space-y-8">
        <div className="text-center bg-slate-800/40 p-6 rounded-[2rem] border border-white/5">
           <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-2">Total Amount Dispatched</p>
           <h2 className="text-4xl font-black text-white italic tracking-tight">{formatCurrency(transaction.amount)}</h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-800/30 p-4 rounded-2xl border border-white/5">
             <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Sender ID</p>
             <p className="text-xs font-black truncate">{transaction.sender.name}</p>
          </div>
          <div className="bg-slate-800/30 p-4 rounded-2xl border border-white/5">
             <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Institution</p>
             <p className="text-xs font-black truncate">{transaction.receiver.bank}</p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-6 py-4">
          <div className="bg-white p-5 rounded-[2.5rem] shadow-[0_0_40px_rgba(16,185,129,0.15)] ring-8 ring-slate-800/50">
            <QRCodeSVG 
              value={qrData} 
              size={180}
              level="H"
              includeMargin={false}
              fgColor="#0f172a"
            />
          </div>
          
          <div className="text-center space-y-2">
            <p className="font-mono text-sm font-black tracking-[0.2em] text-emerald-400 uppercase">
              {transaction.reference}
            </p>
            <p className="text-[9px] text-slate-500 text-center font-bold uppercase tracking-[0.3em]">
              Scan to verify hardware authenticity
            </p>
          </div>
        </div>

        <div className="py-4 border-t border-slate-800/50 flex justify-between items-center text-[10px] font-bold text-slate-500 uppercase tracking-widest">
           <span>{new Date(transaction.date).toLocaleDateString()}</span>
           <span>ODB Network</span>
        </div>
      </div>

      <button className="w-full py-5 bg-white/5 hover:bg-white/10 transition-all border-t border-slate-800 text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500">
         Share Secure Proof
      </button>
    </div>
  );
}

import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase.ts';
import { Transaction } from '../types.ts';
import QRProof from '../components/QRProof.tsx';
import { motion } from 'motion/react';
import { ArrowLeft, Share2, Download } from 'lucide-react';

export default function TransactionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTx() {
      if (!id) return;
      const docRef = doc(db, 'transactions', id);
      const snap = await getDoc(docRef);
      if (snap.exists()) {
        setTransaction({ id: snap.id, ...snap.data() } as Transaction);
      }
      setLoading(false);
    }
    fetchTx();
  }, [id]);

  if (loading) return (
    <div className="max-w-md mx-auto py-20 flex justify-center">
       <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!transaction) return (
    <div className="max-w-md mx-auto py-20 text-center">
      <p className="font-black text-slate-400 uppercase tracking-widest text-xs">Access Denied: Record not found</p>
    </div>
  );

  return (
    <div className="max-w-md mx-auto space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <button 
          onClick={() => navigate(-1)}
          className="p-3 bg-white border border-slate-200 rounded-2xl shadow-sm text-slate-600 hover:text-emerald-500 transition-all hover:scale-105 active:scale-95"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="flex gap-3">
          <button className="p-3 bg-white border border-slate-200 rounded-2xl shadow-sm text-slate-600 hover:text-emerald-500 transition-all hover:scale-105 active:scale-95">
             <Download size={24} />
          </button>
          <button className="p-3 bg-slate-900 border border-slate-800 rounded-2xl shadow-lg text-emerald-400 hover:text-emerald-300 transition-all hover:scale-105 active:scale-95">
             <Share2 size={24} />
          </button>
        </div>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <QRProof transaction={transaction} />
      </motion.div>
    </div>
  );
}

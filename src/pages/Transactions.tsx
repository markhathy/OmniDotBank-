import { useTransactions } from '../hooks/useTransactions.ts';
import { formatCurrency } from '../lib/utils.ts';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowDownLeft, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Transactions() {
  const { transactions, loading } = useTransactions(100);

  return (
    <div className="space-y-6">
      <div className="relative group">
        <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors">
          <Search size={22} />
        </span>
        <input 
          type="text" 
          placeholder="Search encrypted vault records..." 
          className="w-full bg-white border border-slate-200 rounded-[2rem] py-5 pl-14 pr-6 shadow-sm text-sm font-bold text-slate-900 focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-300 transition-all outline-none"
        />
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-8 border-b border-slate-100 bg-slate-50/50">
          <h3 className="font-black text-slate-900 text-lg uppercase tracking-tight">Financial Ledger</h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Audit Trail • Verified</p>
        </div>

        {loading ? (
          <div className="p-8 space-y-4">
             {[...Array(6)].map((_, i) => (
                <div key={i} className="h-20 bg-slate-50 rounded-3xl animate-pulse" />
             ))}
          </div>
        ) : transactions.length === 0 ? (
          <div className="p-20 text-center">
             <div className="w-16 h-16 bg-slate-100 rounded-3xl flex items-center justify-center text-slate-300 mx-auto mb-4">
                <History size={32} />
             </div>
             <p className="uppercase tracking-[0.2em] text-slate-400 font-black text-xs">No activity records found</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {transactions.map((tx, i) => (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
              >
                <Link 
                  to={`/transactions/${tx.id}`}
                  className="flex items-center gap-5 p-6 hover:bg-emerald-50/30 transition-all group"
                >
                  <div className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner font-black group-hover:scale-110 transition-transform",
                    tx.type === 'transfer' ? "bg-slate-200 text-slate-600" : "bg-emerald-100 text-emerald-600"
                  )}>
                    {tx.type === 'transfer' ? <ArrowUpRight size={26} /> : <ArrowDownLeft size={26} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-black text-slate-900 truncate">
                      {tx.type === 'transfer' ? `${tx.receiver.name}` : tx.category}
                    </p>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                      {tx.receiver.bank} • {new Date(tx.date).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={cn(
                      "font-black text-lg italic tracking-tight",
                      tx.type === 'transfer' ? "text-red-500" : "text-emerald-600"
                    )}>
                      {tx.type === 'transfer' ? '-' : '+'}{formatCurrency(tx.amount)}
                    </p>
                    <div className="flex items-center gap-1 justify-end mt-1">
                       <CheckCircle2 size={12} className="text-emerald-500" />
                       <span className="text-[9px] font-black uppercase text-emerald-500 tracking-tighter">Success</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Utility local for this file
import { cn } from '../lib/utils.ts';
import { CheckCircle2, History } from 'lucide-react';

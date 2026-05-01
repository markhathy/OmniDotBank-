import { motion } from 'motion/react';
import { useProfile } from '../hooks/useProfile.ts';
import { useTransactions } from '../hooks/useTransactions.ts';
import { formatCurrency, cn } from '../lib/utils.ts';
import { ArrowUpRight, ArrowDownLeft, Plus, Eye, EyeOff, LayoutGrid, Zap, Phone, Wifi } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { profile, loading } = useProfile();
  const { transactions: recentTransactions, loading: recentLoading } = useTransactions(5);
  const [showBalance, setShowBalance] = useState(true);

  if (loading) return null;

  return (
    <div className="space-y-6">
      {/* Top Section: Balance and Quick Stats */}
      <div className="grid grid-cols-12 gap-6">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="col-span-12 lg:col-span-8 bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
        >
          <div>
            <p className="text-sm font-semibold text-slate-500 mb-1">Total Available Balance</p>
            <div className="flex items-center gap-4">
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 leading-none">
                {showBalance ? formatCurrency(profile?.balance || 0) : '₦ ••••••••'}
              </h2>
              <button 
                onClick={() => setShowBalance(!showBalance)}
                className="p-2 text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 rounded-xl transition-all"
              >
                {showBalance ? <EyeOff size={22} /> : <Eye size={22} />}
              </button>
            </div>
            <div className="flex gap-2 mt-6">
              <span className="px-3 py-1.5 bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-wider rounded-full flex items-center gap-1">
                <ArrowUpRight size={12} /> Tier 3 Account
              </span>
              <span className="px-3 py-1.5 bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-wider rounded-full">
                Active Session
              </span>
            </div>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <Link to="/transfer" className="flex-1 md:flex-none py-4 px-8 bg-emerald-500 text-slate-900 font-black rounded-2xl shadow-xl shadow-emerald-500/20 hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 active:scale-95">
              Send Money
            </Link>
            <button className="flex-1 md:flex-none py-4 px-8 bg-slate-900 text-white font-black rounded-2xl hover:bg-slate-800 transition-all active:scale-95">
              Add Funds
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="col-span-12 lg:col-span-4 bg-emerald-600 p-8 rounded-[2.5rem] text-white flex flex-col justify-between shadow-xl shadow-emerald-900/10 relative overflow-hidden group"
        >
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-2">
              <p className="text-sm font-bold text-emerald-100 opacity-90 uppercase tracking-widest">OmniDot Savings</p>
              <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
                <TrendingUp size={18} />
              </div>
            </div>
            <h4 className="text-2xl font-black">₦ 1,240,000.00</h4>
          </div>
          <div className="relative z-10 text-[10px] font-black uppercase tracking-widest bg-emerald-900/30 p-4 rounded-2xl backdrop-blur-sm mt-6 border border-white/10 group-hover:bg-emerald-900/50 transition-colors">
            Next interest payment: 15 May
          </div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl -z-0"></div>
        </motion.div>
      </div>

      {/* Quick Actions Grid for Mobile, Services for Desktop */}
      <div className="grid grid-cols-12 gap-6">
        {/* Transaction History Section */}
        <section className="col-span-12 lg:col-span-8 bg-white rounded-[2.5rem] shadow-sm border border-slate-200 flex flex-col overflow-hidden">
          <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <div>
              <h3 className="font-black text-slate-900 text-lg uppercase tracking-tight">Recent Transactions</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5 underline">Live Verification Enabled</p>
            </div>
            <Link to="/transactions" className="text-emerald-600 text-xs font-black uppercase tracking-widest hover:bg-emerald-50 px-4 py-2 rounded-xl transition-all">View All</Link>
          </div>
          <div className="flex-1 overflow-hidden p-4 md:p-6">
            {recentLoading ? (
               <div className="p-12 flex justify-center"><div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div></div>
            ) : recentTransactions.length === 0 ? (
               <div className="p-12 text-center text-slate-400 font-bold uppercase tracking-widest text-[10px]">No activity to verify</div>
            ) : (
              <div className="space-y-3">
                {recentTransactions.map((tx) => (
                  <Link key={tx.id} to={`/transactions/${tx.id}`} className="flex items-center justify-between p-4 rounded-3xl bg-slate-50 border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/20 transition-all group active:scale-[0.99] shadow-sm shadow-slate-200/50">
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center font-black shadow-inner",
                        tx.type === 'transfer' ? "bg-slate-200 text-slate-600" : "bg-emerald-100 text-emerald-600"
                      )}>
                        {tx.type === 'transfer' ? <ArrowUpRight size={22} /> : <ArrowDownLeft size={22} />}
                      </div>
                      <div>
                        <p className="font-black text-sm text-slate-900">{tx.type === 'transfer' ? `To ${tx.receiver.name}` : tx.category}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                          {tx.type === 'transfer' ? 'Inter-bank' : 'System Payment'} • {new Date(tx.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                       <p className={cn("font-black text-sm", tx.type === 'transfer' ? "text-red-500" : "text-emerald-600")}>
                         {tx.type === 'transfer' ? '-' : '+'}{formatCurrency(tx.amount)}
                       </p>
                       <div className="flex items-center gap-1 justify-end mt-1">
                          <CheckCircle2 size={10} className="text-emerald-500" />
                          <span className="text-[8px] font-black uppercase tracking-tighter text-emerald-500">Verified</span>
                       </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Financial Services Section */}
        <section className="col-span-12 lg:col-span-4 flex flex-col gap-6">
           <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm flex-1">
              <h3 className="font-black text-slate-900 text-lg uppercase tracking-tight mb-6">Financial Services</h3>
              <div className="grid grid-cols-1 gap-4">
                <Link to="/savings" className="p-5 rounded-3xl bg-slate-50 border border-slate-100 flex items-center justify-between hover:border-emerald-300 transition-all group">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center shadow-sm">
                        <Wallet size={24} />
                      </div>
                      <div>
                        <p className="font-black text-sm text-slate-900">Savings</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Save & Earn 15%</p>
                      </div>
                   </div>
                   <ArrowUpRight size={18} className="text-slate-300 group-hover:text-emerald-500 transition-colors" />
                </Link>
                <Link to="/loans" className="p-5 rounded-3xl bg-slate-50 border border-slate-100 flex items-center justify-between hover:border-indigo-300 transition-all group">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center shadow-sm">
                        <Zap size={24} />
                      </div>
                      <div>
                        <p className="font-black text-sm text-slate-900">Loans</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Instant Approval</p>
                      </div>
                   </div>
                   <ArrowUpRight size={18} className="text-slate-300 group-hover:text-indigo-500 transition-colors" />
                </Link>
              </div>
           </div>

           <div className="bg-amber-50 rounded-[2rem] p-6 border border-amber-100 flex items-center gap-5 shadow-sm shadow-amber-900/5">
              <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center flex-shrink-0 animate-pulse">
                <Shield size={28} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-black text-amber-900 uppercase tracking-tight">Security Alert</p>
                <p className="text-[11px] font-bold text-amber-700/80 leading-tight">New login detected from Abuja, NG. Was this you?</p>
              </div>
              <button className="text-[10px] font-black uppercase text-amber-900 underline hover:no-underline">Verify</button>
           </div>
        </section>
      </div>
    </div>
  );
}

import { CheckCircle2, Shield, Wallet, TrendingUp } from 'lucide-react';

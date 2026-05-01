import { motion } from 'motion/react';
import { Bell, Search, User } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  
  const getTitle = () => {
    switch (location.pathname) {
      case '/': return 'Dashboard';
      case '/transactions': return 'History';
      case '/transfer': return 'Send Money';
      case '/bills': return 'Pay Bills';
      case '/savings': return 'Savings';
      case '/loans': return 'Loans';
      default: return 'OmniDot';
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#f1f5f9]/80 backdrop-blur-md px-4 py-4 flex items-center justify-between md:px-8">
      <div>
        <motion.h1 
          key={location.pathname}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl"
        >
          {getTitle()}
        </motion.h1>
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest hidden md:block mt-1">
          Lagos, Nigeria • Android 15 Verified Session
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden lg:flex items-center gap-2 mr-4 text-right">
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Session ends in</p>
          <p className="font-mono text-sm font-bold text-slate-900">04:59</p>
        </div>
        <button className="p-2.5 rounded-xl bg-white shadow-sm border border-slate-200 text-slate-500 hover:text-emerald-500 transition-colors">
          <Bell size={20} />
        </button>
        <button className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white border-2 border-white shadow-sm">
          <User size={20} />
        </button>
      </div>
    </header>
  );
}

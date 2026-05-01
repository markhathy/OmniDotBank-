import { NavLink } from 'react-router-dom';
import { Home, History, Send, Grid, Wallet, Shield } from 'lucide-react';
import { cn } from '../../lib/utils.ts';

const navItems = [
  { icon: Home, label: 'Dashboard', path: '/' },
  { icon: Send, label: 'Transfers', path: '/transfer' },
  { icon: Grid, label: 'Bills & Airtime', path: '/bills' },
  { icon: Wallet, label: 'Savings & Loans', path: '/savings' },
  { icon: Shield, label: 'Security', path: '/security' },
];

export default function Sidebar() {
  return (
    <aside className="w-72 bg-slate-900 h-screen sticky top-0 hidden md:flex flex-col p-8 text-white">
      <div className="flex items-center gap-3 mb-12">
        <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center font-bold text-slate-900 text-lg">O.</div>
        <h1 className="text-xl font-bold tracking-tight text-emerald-400">OmniDotBank</h1>
      </div>
      
      <div className="flex-1 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-4 px-4 py-3.5 rounded-2xl font-semibold transition-all group",
              isActive 
                ? "bg-slate-800 text-white shadow-lg" 
                : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
            )}
          >
            {({ isActive }) => (
              <>
                <item.icon size={20} className={isActive ? "text-emerald-400" : "group-hover:text-emerald-400 transition-colors"} />
                <span className="text-sm">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>

      <div className="mt-8 p-5 bg-emerald-950/40 rounded-3xl border border-emerald-500/10 backdrop-blur-sm">
        <p className="text-[10px] uppercase font-black tracking-[0.2em] text-emerald-500 mb-2">System Status</p>
        <p className="text-sm text-slate-300 font-medium leading-tight">E2E Encryption Active & Verified</p>
        <div className="flex gap-1.5 mt-3">
          <div className="h-1 flex-1 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.4)]"></div>
          <div className="h-1 flex-1 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.4)]"></div>
          <div className="h-1 flex-1 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.4)]"></div>
        </div>
      </div>
    </aside>
  );
}

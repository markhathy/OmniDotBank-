import { Home, History, Send, Grid, Wallet } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/utils.ts';

const navItems = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: Send, label: 'Send', path: '/transfer' },
  { icon: History, label: 'History', path: '/transactions' },
  { icon: Wallet, label: 'Finance', path: '/savings' },
  { icon: Grid, label: 'More', path: '/bills' },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900 border-t border-slate-800 px-2 py-3 flex items-center justify-around pb-safe md:hidden">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) => cn(
            "flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all duration-300 min-w-16",
            isActive ? "text-emerald-400" : "text-slate-500 hover:text-slate-300"
          )}
        >
          {({ isActive }) => (
            <>
              <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[9px] font-bold uppercase tracking-[0.15em]">{item.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

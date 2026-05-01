import { motion } from 'motion/react';
import { BILL_CATEGORIES } from '../constants.ts';
import { Phone, Wifi, Zap, Tv, Globe, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const iconMap: Record<string, any> = {
  Phone, Wifi, Zap, Globe, Tv
};

export default function Bills() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4">
        {BILL_CATEGORIES.map((cat, i) => {
          const Icon = iconMap[cat.icon] || Plus;
          return (
            <motion.button
              key={cat.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-5 rounded-[1.8rem] shadow-sm border border-gray-100 flex items-center justify-between group hover:border-blue-200 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-700 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                  <Icon size={28} />
                </div>
                <div className="text-left">
                  <h4 className="font-bold text-gray-900">{cat.name}</h4>
                  <p className="text-xs text-gray-400 font-medium">Quick & Secure payment</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-gray-300 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
            </motion.button>
          );
        })}
      </div>

      <section className="mt-8 space-y-4">
        <h3 className="font-bold text-gray-800 ml-1">Recent Billers</h3>
        <div className="flex gap-4 overflow-x-auto pb-4 px-1 no-scrollbar">
          {[
            { name: 'MTN', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/MTN_Logo.svg' },
            { name: 'Airtel', logo: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Airtel_logo-01.png' },
            { name: 'DSTV', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/MultiChoice_Logo.svg' },
            { name: 'Ikeja Electric', logo: 'https://ikejaelectric.com/wp-content/uploads/2021/04/IE-Logo-1.png' }
          ].map((biller, i) => (
            <div key={i} className="flex flex-col items-center gap-2 min-w-[80px]">
               <div className="w-16 h-16 bg-white rounded-2xl p-3 border border-gray-100 shadow-sm flex items-center justify-center overflow-hidden">
                 <img src={biller.logo} alt={biller.name} className="max-w-full grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer" />
               </div>
               <span className="text-[10px] font-bold text-gray-500 uppercase">{biller.name}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

import { Plus } from 'lucide-react';

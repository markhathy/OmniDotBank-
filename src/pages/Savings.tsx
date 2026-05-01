import { motion } from 'motion/react';
import { PiggyBank, Target, TrendingUp, Lock } from 'lucide-react';
import { formatCurrency } from '../lib/utils.ts';

export default function Savings() {
  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-indigo-600 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-xl shadow-indigo-100"
      >
        <TrendingUp className="absolute top-4 right-4 text-indigo-400 rotate-12" size={80} />
        <div className="relative z-10">
          <p className="text-indigo-100/80 text-sm font-medium mb-1">Total Savings</p>
          <h2 className="text-4xl font-black mb-6">₦ 1,240,000.00</h2>
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
             Avg. 15.5% P.A Interest
          </div>
        </div>
      </motion.div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-800 ml-1">Savings Plans</h3>
        <div className="grid grid-cols-1 gap-4">
          {[
            { title: 'Goal Savings', desc: 'Save for rent, car or vacation', icon: Target, color: 'text-orange-600', bg: 'bg-orange-50' },
            { title: 'SafeLock', desc: 'Lock funds and earn upfront interest', icon: Lock, color: 'text-blue-600', bg: 'bg-blue-50' },
            { title: 'OmniFlex', desc: 'Flexible daily savings with interest', icon: PiggyBank, color: 'text-indigo-600', bg: 'bg-indigo-50' }
          ].map((plan, i) => (
            <motion.div 
              key={i}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-5 rounded-[1.8rem] shadow-sm border border-gray-100 flex items-center justify-between group cursor-pointer hover:border-indigo-200"
            >
               <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 ${plan.bg} ${plan.color} rounded-2xl flex items-center justify-center`}>
                    <plan.icon size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{plan.title}</h4>
                    <p className="text-xs text-gray-400 font-medium">{plan.desc}</p>
                  </div>
               </div>
               <div className="bg-gray-50 p-2 rounded-xl text-gray-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                  <Lock size={16} />
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

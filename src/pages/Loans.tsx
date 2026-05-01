import { motion } from 'motion/react';
import { LOAN_OFFERS } from '../constants.ts';
import { Zap, ShieldCheck, ChevronRight } from 'lucide-react';
import { formatCurrency } from '../lib/utils.ts';

export default function Loans() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-[2rem] p-6 border border-gray-100 shadow-sm overflow-hidden relative">
         <div className="absolute -top-10 -right-10 w-40 h-40 bg-teal-50 rounded-full -z-10 blur-3xl"></div>
         <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-2xl flex items-center justify-center">
               <ShieldCheck size={28} />
            </div>
            <div>
               <h3 className="font-bold text-gray-900">Your Credit Score</h3>
               <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Excellent (740+)</p>
            </div>
         </div>
         <div className="flex items-center gap-2">
            <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden flex gap-1">
               <div className="w-[85%] h-full bg-teal-500 rounded-full"></div>
            </div>
            <span className="text-xs font-black text-teal-600">85%</span>
         </div>
         <p className="text-xs text-gray-500 mt-4 italic font-medium">You qualify for higher limits & lower rates!</p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-800 ml-1">Instant Loan Offers</h3>
        <div className="space-y-4">
           {LOAN_OFFERS.map((offer, i) => (
             <motion.div 
               key={offer.id}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
               className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm relative overflow-hidden group border-l-4 border-l-teal-500 cursor-pointer"
             >
                <div className="flex justify-between items-start mb-4">
                   <div>
                      <h4 className="font-black text-lg text-gray-900">{offer.name}</h4>
                      <p className="text-xs text-gray-400 font-medium">{offer.duration} duration</p>
                   </div>
                   <div className="bg-teal-50 text-teal-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                      {offer.interestRate}% Int.
                   </div>
                </div>
                <div className="flex justify-between items-center">
                   <div>
                      <p className="text-gray-400 text-[10px] font-bold uppercase tracking-tighter">Up to</p>
                      <h5 className="text-xl font-bold text-gray-900">{formatCurrency(offer.maxAmount)}</h5>
                   </div>
                   <button className="bg-gray-900 text-white p-3 rounded-2xl group-hover:bg-teal-600 transition-colors">
                      <Zap size={20} fill="currentColor" />
                   </button>
                </div>
             </motion.div>
           ))}
        </div>
      </div>
    </div>
  );
}

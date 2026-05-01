import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../lib/firebase.ts';
import { motion } from 'motion/react';
import { ShieldCheck, Dot } from 'lucide-react';

export default function Login() {
  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-100 px-6">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="mb-12 text-center"
      >
        <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center mb-8 shadow-2xl shadow-slate-900/20 mx-auto border-4 border-white">
          <span className="text-emerald-400 font-black text-4xl italic">O.</span>
        </div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2 italic underline decoration-emerald-500 decoration-4 underline-offset-8">OmniDotBank</h1>
        <p className="text-slate-500 font-bold text-sm uppercase tracking-[0.2em] mt-6">
          Premium Digital Asset Control
        </p>
      </motion.div>

      <div className="w-full max-w-sm space-y-4">
        <button
          onClick={handleLogin}
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black py-5 rounded-[2rem] shadow-2xl shadow-slate-900/20 transition-all flex items-center justify-center gap-4 active:scale-95 border-b-4 border-slate-700"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-6 h-6 bg-white p-0.5 rounded-full" />
          Access Vault with Google
        </button>
        
        <div className="flex items-center gap-3 justify-center text-slate-400 text-[10px] font-black mt-10 py-5 px-8 bg-white border border-slate-200 rounded-3xl uppercase tracking-widest shadow-sm">
          <ShieldCheck size={18} className="text-emerald-500" />
          <span>E2E Verification Hardware Active</span>
        </div>
      </div>

      <footer className="absolute bottom-10 text-center">
        <p className="text-slate-400 text-[9px] font-bold uppercase tracking-[0.2em]">
          NDIC Insured • Licensed by Central Bank of Nigeria
        </p>
      </footer>
    </div>
  );
}

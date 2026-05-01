/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './lib/firebase.ts';
import Login from './pages/Login.tsx';
import Dashboard from './pages/Dashboard.tsx';
import Transactions from './pages/Transactions.tsx';
import TransactionDetail from './pages/TransactionDetail.tsx';
import Transfer from './pages/Transfer.tsx';
import Bills from './pages/Bills.tsx';
import Savings from './pages/Savings.tsx';
import Loans from './pages/Loans.tsx';
import BottomNav from './components/layout/BottomNav.tsx';
import Header from './components/layout/Header.tsx';

import Sidebar from './components/layout/Sidebar.tsx';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-100">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-12 h-12 bg-emerald-500 rounded-full mb-4"></div>
          <p className="text-slate-900 font-bold tracking-tighter">OmniDotBank</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-slate-100 text-slate-900">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0 max-h-screen overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto px-4 py-4 md:px-8 md:pb-8 no-scrollbar">
            <div className="max-w-6xl mx-auto w-full pb-20 md:pb-0">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/transactions" element={<Transactions />} />
                <Route path="/transactions/:id" element={<TransactionDetail />} />
                <Route path="/transfer" element={<Transfer />} />
                <Route path="/bills" element={<Bills />} />
                <Route path="/savings" element={<Savings />} />
                <Route path="/loans" element={<Loans />} />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </div>
          </main>
          <BottomNav />
        </div>
      </div>
    </BrowserRouter>
  );
}


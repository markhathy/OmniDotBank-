import { useState, useEffect } from 'react';
import { collection, query, where, orderBy, onSnapshot, limit } from 'firebase/firestore';
import { db, auth } from '../lib/firebase.ts';
import { Transaction } from '../types.ts';

export function useTransactions(maxCount = 50) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth.currentUser) {
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, 'transactions'),
      where('senderId', '==', auth.currentUser.uid),
      orderBy('date', 'desc'),
      limit(maxCount)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const txs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Transaction[];
      setTransactions(txs);
      setLoading(false);
    }, (error) => {
      console.error("Transactions fetch error:", error);
      setLoading(false);
    });

    return unsubscribe;
  }, [maxCount]);

  return { transactions, loading };
}

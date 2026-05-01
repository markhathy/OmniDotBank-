import { useState, useEffect } from 'react';
import { doc, onSnapshot, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase.ts';
import { UserProfile } from '../types.ts';
import { generateAccountNumber } from '../lib/utils.ts';

export function useProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth.currentUser) {
      setLoading(false);
      return;
    }

    const docRef = doc(db, 'users', auth.currentUser.uid);
    
    const unsubscribe = onSnapshot(docRef, async (snapshot) => {
      if (snapshot.exists()) {
        setProfile(snapshot.data() as UserProfile);
      } else {
        // Create initial profile if it doesn't exist
        const newProfile: UserProfile = {
          uid: auth.currentUser!.uid,
          email: auth.currentUser!.email || '',
          displayName: auth.currentUser!.displayName || 'User',
          accountNumber: generateAccountNumber(),
          balance: 250000, // Initial demo balance
          phoneNumber: '',
          bvn: '222******89',
          createdAt: new Date().toISOString(),
        };
        await setDoc(docRef, newProfile);
        setProfile(newProfile);
      }
      setLoading(false);
    }, (error) => {
      console.error("Firestore error:", error);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  return { profile, loading };
}

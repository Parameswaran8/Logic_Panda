import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { LoadingScreen } from '@components/common/LoadingScreen';
import { AnimatePresence } from 'framer-motion';

import { authService } from '@services/firebase/firebase.service';
import { firestoreService, type UserProfile } from '@services/firebase/firestore.service';


interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [minTimePassed, setMinTimePassed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMinTimePassed(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const unsubscribe = authService.subscribeToAuthChanges(async (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        const userProfile = await firestoreService.getUserProfile(currentUser.uid);
        setProfile(userProfile);
      } else {
        setProfile(null);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);



  return (
    <AuthContext.Provider value={{ user, profile, loading }}>
      <AnimatePresence>
        {(loading || !minTimePassed) && (
          <LoadingScreen key="loading-screen" />
        )}
      </AnimatePresence>
      {!loading && minTimePassed && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

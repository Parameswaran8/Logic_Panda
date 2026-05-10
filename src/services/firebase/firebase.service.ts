import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  type User
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

import { firebaseConfig } from '@config/firebase.config';

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const authService = {
  // Login
  login: (email: string, pass: string) => {
    return signInWithEmailAndPassword(auth, email, pass);
  },

  // Register
  register: (email: string, pass: string) => {
    return createUserWithEmailAndPassword(auth, email, pass);
  },

  // Logout
  logout: () => {
    return signOut(auth);
  },

  // Auth state listener
  subscribeToAuthChanges: (callback: (user: User | null) => void) => {
    return onAuthStateChanged(auth, callback);
  },
};

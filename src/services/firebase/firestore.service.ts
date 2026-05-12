import { 
  doc, 
  setDoc, 
  getDoc, 
  collection, 
  query, 
  where, 
  getDocs,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from './firebase.service';
import type { Role } from '@constants/index';


export interface UserProfile {
  uid: string;
  fullName: string;
  email: string;
  username: string;
  password?: string; // Optional, usually managed by Auth
  role: Role;
  userRole: string; // Dynamic role string
  companyId: string;
  companyName: string;
  isActive: boolean;
  companyAdmin: boolean;
  isSuperAdmin: boolean;
  timezone: string;
  createdAt: any;
  createdBy: string | null;
}


export interface Company {
  companyId: string;
  companyName: string;
  companyCode: string;
  adminUid: string;
  createdAt: any;
  isActive: boolean;
}

export const firestoreService = {
  // Create User Profile
  createUserProfile: async (uid: string, profile: Partial<UserProfile>) => {
    const userRef = doc(db, 'users', uid);
    await setDoc(userRef, {
      ...profile,
      uid,
      isActive: true,
      createdAt: serverTimestamp(),
    });
  },

  // Get User Profile
  getUserProfile: async (uid: string) => {
    const userRef = doc(db, 'users', uid);
    const userSnap = await getDoc(userRef);
    return userSnap.exists() ? (userSnap.data() as UserProfile) : null;
  },

  // Create Company
  createCompany: async (company: Omit<Company, 'createdAt' | 'isActive'>) => {
    const companyRef = doc(db, 'companies', company.companyId);
    await setDoc(companyRef, {
      ...company,
      isActive: true,
      createdAt: serverTimestamp(),
    });
  },

  // Get Company by ID
  getCompany: async (companyId: string) => {
    const companyRef = doc(db, 'companies', companyId);
    const companySnap = await getDoc(companyRef);
    return companySnap.exists() ? (companySnap.data() as Company) : null;
  },

  // Save Dynamic Registration Data
  saveRegistration: async (data: any) => {
    const regRef = doc(collection(db, 'registrations'));
    const uid = regRef.id;
    await setDoc(regRef, {
      ...data,
      registrationId: uid,
      status: 'pending',
      submittedAt: serverTimestamp(),
    });
    return uid;
  },

  // Get all registrations
  getRegistrations: async () => {
    const q = query(collection(db, 'registrations'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ 
      id: doc.id, 
      ...doc.data() 
    }));
  }
};

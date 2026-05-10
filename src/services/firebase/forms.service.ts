import { 
  doc, 
  setDoc, 
  getDoc, 
  collection, 
  query, 
  where, 
  getDocs,
  serverTimestamp,
  updateDoc,
  deleteDoc
} from 'firebase/firestore';
import { db } from './firebase.service';

// Normalized Interfaces for Firestore
export interface FormMetadata {
  id: string;
  name: string;
  description?: string;
  status: 'draft' | 'published';
  createdAt: any;
  updatedAt: any;
  authorId: string;
  formType: string; // e.g., 'registration', 'team'
}

export interface NormalizedForm {
  metadata: FormMetadata;
  structure: {
    screenIds: string[];
    screens: Record<string, {
      id: string;
      name: string;
      icon?: string;
      sectionIds: string[];
    }>;
    sections: Record<string, {
      id: string;
      title: string;
      icon?: string;
      fieldIds: string[];
    }>;
    fields: Record<string, any>; // Complex Field object
  };
}

export const formsService = {
  // Save a complete form using the normalized structure
  saveForm: async (form: NormalizedForm) => {
    const formRef = doc(db, 'forms', form.metadata.id);
    await setDoc(formRef, {
      ...form,
      'metadata.updatedAt': serverTimestamp(),
    }, { merge: true });
  },

  // Get a single form by ID
  getForm: async (formId: string) => {
    const formRef = doc(db, 'forms', formId);
    const formSnap = await getDoc(formRef);
    return formSnap.exists() ? (formSnap.data() as NormalizedForm) : null;
  },

  // Get all forms for a specific type (e.g., all 'registration' forms)
  getFormsByType: async (formType: string) => {
    const formsRef = collection(db, 'forms');
    const q = query(formsRef, where('metadata.formType', '==', formType));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as NormalizedForm);
  },

  // Delete a form
  deleteForm: async (formId: string) => {
    const formRef = doc(db, 'forms', formId);
    await deleteDoc(formRef);
  },

  // Update only metadata
  updateMetadata: async (formId: string, metadata: Partial<FormMetadata>) => {
    const formRef = doc(db, 'forms', formId);
    await updateDoc(formRef, {
      'metadata': metadata,
      'metadata.updatedAt': serverTimestamp()
    });
  }
};

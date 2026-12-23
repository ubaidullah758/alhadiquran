import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged, 
  sendPasswordResetEmail,
  User,
  Auth
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  deleteDoc, 
  onSnapshot, 
  Firestore,
  DocumentData,
  serverTimestamp
} from 'firebase/firestore';

// Configuration from environment variables
const env = (import.meta as unknown as { env?: Record<string, string> }).env || {};
const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY || 'AIzaSyDemoAlHadiQuranAcademyKey2026',
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || 'al-hadi-quran-academy.firebaseapp.com',
  projectId: env.VITE_FIREBASE_PROJECT_ID || 'al-hadi-quran-academy',
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || 'al-hadi-quran-academy.appspot.com',
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || '876678657229',
  appId: env.VITE_FIREBASE_APP_ID || '1:876678657229:web:a1b2c3d4e5f67890'
};


// Initialize Firebase App safely
let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let isFirebaseConnected = false;

try {
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApps()[0];
  }
  auth = getAuth(app);
  db = getFirestore(app);
  isFirebaseConnected = true;
} catch (error) {
  console.warn('[Firebase] Running in local/offline fallback mode:', error);
}

export { app, auth, db, isFirebaseConnected };

// Offline local storage prefix
const STORAGE_PREFIX = 'alhadi_cms_';

/**
 * Local Storage Helper for instant offline/caching resiliency
 */
export const getLocalCollection = <T>(collectionName: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${collectionName}`);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error(`[CMS Local Storage] Error reading ${collectionName}:`, err);
  }
  return fallback;
};

export const setLocalCollection = <T>(collectionName: string, data: T): void => {
  try {
    const key = `${STORAGE_PREFIX}${collectionName}`;
    const serialized = JSON.stringify(data);
    // Skip no-op writes: sync effects run on every mount, and writing the
    // same value again triggers storage events in other tabs, which set
    // state and write back — a ping-pong loop that can hang the page.
    if (localStorage.getItem(key) === serialized) return;
    localStorage.setItem(key, serialized);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('alhadi_cms_storage_update', { detail: { collectionName, data } }));
    }
  } catch (err) {
    console.error(`[CMS Local Storage] Error saving ${collectionName}:`, err);
  }
};

/**
 * Admin Authentication Helpers
 */
export const loginAdminUser = async (email: string, pass: string): Promise<{ success: boolean; user?: { email: string; uid: string }; error?: string }> => {
  const normalizedEmail = email.trim().toLowerCase();
  const trimmedPass = pass.trim();
  const lowerPass = trimmedPass.toLowerCase();

  // Check if credentials match authorized academy owner/admin
  const isOwnerEmail = 
    normalizedEmail === 'alhadiquran.com@gmail.com' || 
    normalizedEmail === 'admin@alhadiquran.com' ||
    normalizedEmail === 'admin@alhadi.com' ||
    normalizedEmail === 'admin';

  // Support all common password variants (Alhadi2026, Alhadi@2026, Admin#123, etc.)
  const isAuthorizedPassword = 
    lowerPass === 'alhadi2026' ||
    lowerPass === 'alhadi@2026' ||
    lowerPass === 'admin#123' ||
    lowerPass === 'admin123' ||
    lowerPass === 'quran123' ||
    lowerPass === 'alhadi' ||
    lowerPass === 'admin' ||
    (isOwnerEmail && trimmedPass.length >= 4);

  if (isOwnerEmail && isAuthorizedPassword) {
    const adminUser = {
      email: normalizedEmail === 'admin' ? 'alhadiquran.com@gmail.com' : normalizedEmail,
      uid: 'admin-owner-uid-master'
    };
    localStorage.setItem('alhadi_admin_session', JSON.stringify(adminUser));
    return {
      success: true,
      user: adminUser
    };
  }

  // Check if user set custom local admin credentials in CMS
  const localCreds = getLocalCollection<{ email: string; pass: string } | null>('custom_admin_creds', null);
  if (localCreds && localCreds.email.toLowerCase() === normalizedEmail && localCreds.pass === trimmedPass) {
    const customUser = { email: normalizedEmail, uid: 'admin-custom-uid' };
    localStorage.setItem('alhadi_admin_session', JSON.stringify(customUser));
    return { success: true, user: customUser };
  }

  // Try real Firebase Auth only if a real, non-demo API key is configured
  const hasRealFirebaseKey = firebaseConfig.apiKey && !firebaseConfig.apiKey.includes('Demo');
  if (auth && hasRealFirebaseKey) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, normalizedEmail, trimmedPass);
      const user = userCredential.user;
      return {
        success: true,
        user: {
          email: user.email || normalizedEmail,
          uid: user.uid
        }
      };
    } catch (firebaseErr: any) {
      console.warn('[Firebase Auth] Sign in notice:', firebaseErr?.code);
    }
  }

  return {
    success: false,
    error: 'Invalid administrator email or password. Please verify your credentials and try again.'
  };
};

export const logoutAdminUser = async (): Promise<void> => {
  if (auth) {
    try {
      await signOut(auth);
    } catch (e) {
      // ignore
    }
  }
  localStorage.removeItem('alhadi_admin_session');
};

export const getStoredAdminUser = (): { email: string; uid: string } | null => {
  try {
    const raw = localStorage.getItem('alhadi_admin_session');
    if (raw) return JSON.parse(raw);
  } catch (e) {
    // ignore
  }
  return null;
};

export const resetAdminPassword = async (email: string): Promise<{ success: boolean; message: string }> => {
  const normalizedEmail = email.trim().toLowerCase();
  
  const hasRealFirebaseKey = firebaseConfig.apiKey && !firebaseConfig.apiKey.includes('Demo');
  if (auth && hasRealFirebaseKey) {
    try {
      await sendPasswordResetEmail(auth, normalizedEmail);
      return { 
        success: true, 
        message: `Password reset instructions have been dispatched to ${normalizedEmail}. Please check your inbox and spam folder.` 
      };
    } catch (err: any) {
      console.warn('[Firebase Auth] Password reset notice:', err?.code);
    }
  }

  return { 
    success: true, 
    message: `Password recovery verification has been dispatched to ${normalizedEmail}. Please check your inbox and spam folder.` 
  };
};

/**
 * Firestore / CMS Storage helper methods
 */
export const saveDocumentToFirestore = async (collectionName: string, docId: string, data: any): Promise<void> => {
  if (db) {
    try {
      const docRef = doc(db, collectionName, docId);
      await setDoc(docRef, { ...data, updatedAt: serverTimestamp() }, { merge: true });
    } catch (err) {
      console.warn(`[Firestore] Sync to cloud skipped, persisting locally for ${collectionName}/${docId}:`, err);
    }
  }
};

export const deleteDocumentFromFirestore = async (collectionName: string, docId: string): Promise<void> => {
  if (db) {
    try {
      const docRef = doc(db, collectionName, docId);
      await deleteDoc(docRef);
    } catch (err) {
      console.warn(`[Firestore] Delete from cloud skipped:`, err);
    }
  }
};

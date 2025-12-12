import { initializeApp, getApps } from 'firebase/app';
import { initializeAuth, getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { Platform } from 'react-native';

// Conditionally import React Native-specific modules
let getReactNativePersistence = null;
let AsyncStorage = null;

if (Platform.OS !== 'web') {
  // Only import these on native platforms
  const authModule = require('firebase/auth');
  getReactNativePersistence = authModule.getReactNativePersistence;
  AsyncStorage = require('@react-native-async-storage/async-storage').default;
}

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID
};

// Initialize Firebase App
let app;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
  console.log('✅ Firebase App initialized');
} else {
  app = getApps()[0];
  console.log('✅ Firebase App already initialized');
}

// Initialize Auth - different approach for web vs native
let auth;
if (Platform.OS === 'web') {
  // Web uses browser localStorage automatically
  auth = getAuth(app);
  console.log('✅ Firebase Auth initialized (web - uses localStorage)');
} else {
  // Native uses AsyncStorage persistence
  try {
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage)
    });
    console.log('✅ Firebase Auth initialized with AsyncStorage persistence');
  } catch (error) {
    // If auth is already initialized, get the existing instance
    if (error.code === 'auth/already-initialized') {
      auth = getAuth(app);
      console.log('✅ Firebase Auth already initialized, using existing instance');
    } else {
      console.error('❌ Firebase Auth initialization error:', error);
      throw error;
    }
  }
}

// Initialize Firestore
const db = getFirestore(app);
console.log('✅ Firestore initialized');

// Log connection status
//console.log('🔥 Firebase Connection Status:');
//console.log('  - App:', app ? 'Connected' : 'Not Connected');
//console.log('  - Auth:', auth ? 'Connected' : 'Not Connected');
//console.log('  - Firestore:', db ? 'Connected' : 'Not Connected');
//console.log('  - Project ID:', firebaseConfig.projectId || 'Not Set');
//console.log('  - Platform:', Platform.OS);

export { auth };
export { db };
import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';
import * as SecureStore from 'expo-secure-store';
import { firebaseConfig } from '../firebaseConfig';

let app: FirebaseApp;
let auth: Auth;
let db: Firestore;
let storage: FirebaseStorage;

export function getFirebase() {
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
    // Use React Native persistence for Auth with SecureStore
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence({
        getItem: (key: string) => SecureStore.getItemAsync(key),
        setItem: (key: string, value: string) => SecureStore.setItemAsync(key, value),
        removeItem: (key: string) => SecureStore.deleteItemAsync(key),
      } as any),
    });
    db = getFirestore(app);
    storage = getStorage(app);
  }
  return { app, auth, db, storage };
}

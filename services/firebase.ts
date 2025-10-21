// Placeholder Firebase init, ready to be wired up
// Replace with your Firebase config when ready

export type FirebaseConfig = {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
};

export const initializeFirebase = (config?: Partial<FirebaseConfig>) => {
  // no-op for now to avoid requiring native setup
  return { initialized: true, config } as const;
};

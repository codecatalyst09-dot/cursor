import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import type { StudentUser } from '../types/models';

export type AuthContextValue = {
  currentUser: StudentUser | null;
  isAuthenticating: boolean;
  signIn: (params: { email: string; password: string }) => Promise<void>;
  register: (params: { name: string; email: string; password: string; className?: string }) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<StudentUser | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false);

  useEffect(() => {
    const handleAppStateChange = (state: AppStateStatus) => {
      // placeholder for token refresh or background tasks
    };
    const sub = AppState.addEventListener('change', handleAppStateChange);
    return () => sub.remove();
  }, []);

  const signIn = useCallback(async ({ email }: { email: string; password: string }) => {
    setIsAuthenticating(true);
    try {
      // Placeholder: replace with Firebase Auth signInWithEmailAndPassword
      await new Promise((r) => setTimeout(r, 600));
      setCurrentUser({
        id: 'demo-student-id',
        name: 'Demo Student',
        email,
        className: 'Grade 10 - A',
        photoUrl: undefined,
        role: 'student',
      });
    } finally {
      setIsAuthenticating(false);
    }
  }, []);

  const register = useCallback(async ({ name, email, className }: { name: string; email: string; password: string; className?: string }) => {
    setIsAuthenticating(true);
    try {
      // Placeholder: replace with Firebase Auth createUserWithEmailAndPassword + Firestore profile
      await new Promise((r) => setTimeout(r, 800));
      setCurrentUser({
        id: 'new-student-id',
        name,
        email,
        className: className ?? 'Unassigned',
        photoUrl: undefined,
        role: 'student',
      });
    } finally {
      setIsAuthenticating(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    // Placeholder: replace with Firebase signOut
    await new Promise((r) => setTimeout(r, 300));
    setCurrentUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(() => ({ currentUser, isAuthenticating, signIn, register, signOut }), [currentUser, isAuthenticating, signIn, register, signOut]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

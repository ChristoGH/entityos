/**
 * Auth context — wraps Firebase Authentication.
 * Provides current user, roles, and auth state to the entire app.
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { User, Role } from '@/types';

// TODO: Import and configure Firebase
// import { getAuth, onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  hasRole: (role: Role) => boolean;
  hasAnyRole: (roles: Role[]) => boolean;
  isSuperUser: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Replace with Firebase onAuthStateChanged
    // const auth = getAuth();
    // const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
    //   if (firebaseUser) {
    //     const token = await firebaseUser.getIdToken();
    //     const profile = await fetch('/api/auth/verify', {
    //       headers: { Authorization: `Bearer ${token}` },
    //       method: 'POST',
    //     }).then(r => r.json());
    //     setUser(profile);
    //   } else {
    //     setUser(null);
    //   }
    //   setLoading(false);
    // });
    // return unsubscribe;

    // Dev placeholder — auto-login as a dev user
    setUser({
      uid: 'dev-user-001',
      email: 'dev@example.com',
      displayName: 'Dev User',
      roles: ['superUser'],
      teamIds: ['team-a', 'team-b'],
      status: 'active',
      createdAt: new Date().toISOString(),
    });
    setLoading(false);
  }, []);

  const signIn = async () => {
    // TODO: Firebase sign-in
    // const auth = getAuth();
    // await signInWithPopup(auth, new GoogleAuthProvider());
  };

  const handleSignOut = async () => {
    // TODO: Firebase sign-out
    // const auth = getAuth();
    // await signOut(auth);
    setUser(null);
  };

  const hasRole = (role: Role) => user?.roles.includes(role) ?? false;
  const hasAnyRole = (roles: Role[]) => roles.some((r) => user?.roles.includes(r));
  const isSuperUser = () => hasRole('superUser');

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signIn,
        signOut: handleSignOut,
        hasRole,
        hasAnyRole,
        isSuperUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

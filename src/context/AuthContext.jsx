import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  auth,
  googleProvider,
  isFirebaseConfigured,
} from '../config/firebase.js';

const AuthContext = createContext(null);

function assertConfigured() {
  if (!isFirebaseConfigured || !auth) {
    const error = new Error(
      'Firebase configuration is missing. Add VITE_FIREBASE_* variables to .env and restart the dev server.'
    );
    error.code = 'auth/missing-config';
    throw error;
  }
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(isFirebaseConfigured);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  async function register(fullName, email, password) {
    assertConfigured();
    await setPersistence(auth, browserLocalPersistence);
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    const trimmedName = fullName.trim();
    if (trimmedName) {
      await updateProfile(credential.user, { displayName: trimmedName });
      setCurrentUser({ ...credential.user, displayName: trimmedName });
    }

    return credential.user;
  }

  async function login(email, password) {
    assertConfigured();
    await setPersistence(auth, browserLocalPersistence);
    const credential = await signInWithEmailAndPassword(auth, email, password);
    return credential.user;
  }

  async function loginWithGoogle() {
    assertConfigured();
    await setPersistence(auth, browserLocalPersistence);
    const credential = await signInWithPopup(auth, googleProvider);
    return credential.user;
  }

  async function resetPassword(email) {
    assertConfigured();
    await sendPasswordResetEmail(auth, email);
  }

  async function logout() {
    assertConfigured();
    await signOut(auth);
  }

  const value = {
    currentUser,
    loading,
    isFirebaseConfigured,
    register,
    login,
    loginWithGoogle,
    resetPassword,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }
  return context;
}

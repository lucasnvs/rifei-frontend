import React, { createContext, useContext, useState, useEffect, ReactNode, useRef } from 'react';
import {
  User,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  UserCredential,
  setPersistence,
  browserLocalPersistence
} from 'firebase/auth';
import { auth } from '../config/firebase';

// Callback para notificar erro de servidor
let onServerError: (() => void) | null = null;

export const setAuthServerErrorCallback = (callback: () => void) => {
  onServerError = callback;
};

interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  register: (email: string, password: string) => Promise<UserCredential>;
  login: (email: string, password: string) => Promise<UserCredential>;
  loginWithGoogle: () => Promise<UserCredential>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  getToken: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [cachedToken, setCachedToken] = useState<string | null>(null);
  const [tokenFetchedAt, setTokenFetchedAt] = useState<number>(0);
  const sessionTimeoutRef = useRef<number | null>(null);
  const TOKEN_CACHE_MS = 5 * 60 * 1000;
  const PERSISTENCE_DAYS = 7;
  const PERSISTENCE_MS = PERSISTENCE_DAYS * 24 * 60 * 60 * 1000;
  const SESSION_START_KEY = 'rifei-auth-session-start';

  const markSessionStart = () => {
    try {
      localStorage.setItem(SESSION_START_KEY, Date.now().toString());
    } catch (err) {
      console.error('Erro ao salvar início da sessão', err);
    }
  };

  const clearSessionStart = () => {
    try {
      localStorage.removeItem(SESSION_START_KEY);
    } catch (err) {
      console.error('Erro ao limpar início da sessão', err);
    }
  };

  const register = async (email: string, password: string): Promise<UserCredential> => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    setCurrentUser(cred.user);
    setLoading(false);
    markSessionStart();
    return cred;
  };

  const login = async (email: string, password: string): Promise<UserCredential> => {
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      setCurrentUser(cred.user);
      setLoading(false);
      markSessionStart();
      return cred;
    } catch (error: any) {
      if (error.code === 'auth/network-request-failed' && onServerError) {
        onServerError();
      }
      throw error;
    }
  };

  const loginWithGoogle = async (): Promise<UserCredential> => {
    try {
      const provider = new GoogleAuthProvider();
      const cred = await signInWithPopup(auth, provider);
      setCurrentUser(cred.user);
      setLoading(false);
      markSessionStart();
      return cred;
    } catch (error: any) {
      if (error.code === 'auth/network-request-failed' && onServerError) {
        onServerError();
      }
      throw error;
    }
  };

  const logout = async (): Promise<void> => {
    setCachedToken(null);
    setTokenFetchedAt(0);
    if (sessionTimeoutRef.current) {
      window.clearTimeout(sessionTimeoutRef.current);
      sessionTimeoutRef.current = null;
    }
    clearSessionStart();
    return signOut(auth);
  };

  const resetPassword = async (email: string): Promise<void> => {
    return sendPasswordResetEmail(auth, email);
  };

  const getToken = async (): Promise<string | null> => {
    if (currentUser) {
      const now = Date.now();
      if (cachedToken && now - tokenFetchedAt < TOKEN_CACHE_MS) {
        return cachedToken;
      }

      const token = await currentUser.getIdToken();
      setCachedToken(token);
      setTokenFetchedAt(now);
      return token;
    }
    return null;
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setCachedToken(null);
      setTokenFetchedAt(0);
      setLoading(false);

      if (sessionTimeoutRef.current) {
        window.clearTimeout(sessionTimeoutRef.current);
        sessionTimeoutRef.current = null;
      }

      if (user) {
        const now = Date.now();
        const storedRaw = localStorage.getItem(SESSION_START_KEY);
        let stored = storedRaw ? Number(storedRaw) : NaN;

        if (!storedRaw || Number.isNaN(stored)) {
          stored = now;
          markSessionStart();
        }

        const elapsed = now - stored;

        if (elapsed >= PERSISTENCE_MS) {
          // Expired session: sign out immediately
          logout();
          return;
        }

        // Schedule auto sign-out when hitting 7 days
        const remaining = Math.max(PERSISTENCE_MS - elapsed, 0);
        sessionTimeoutRef.current = window.setTimeout(() => {
          logout();
        }, remaining);
      } else {
        clearSessionStart();
      }
    });

    return unsubscribe;
  }, []);

  // Ensure persistence across reloads to avoid repeated logins
  useEffect(() => {
    setPersistence(auth, browserLocalPersistence)
      .then(() => {
        // Persistência configurada; o controle de expiração é tratado no listener acima.
      })
      .catch((err) => {
      console.error('Erro ao configurar persistência da sessão', err);
      });
  }, []);

  const value: AuthContextType = {
    currentUser,
    loading,
    register,
    login,
    loginWithGoogle,
    logout,
    resetPassword,
    getToken,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

// src/context/AuthContext.jsx
import { createContext, useContext, useEffect, useState } from 'react';
import * as la from '../lib/localAuth.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => la.getCurrentUser());

  useEffect(() => {
    const fn = () => setUser(la.getCurrentUser());
    window.addEventListener('storage', fn);
    return () => window.removeEventListener('storage', fn);
  }, []);

  const signup = async (payload) => { const u = await la.signup(payload); setUser(u); return u; };
  const login  = async (payload) => { const u = await la.login(payload);  setUser(u); return u; };
  const logout = () => { la.logout(); setUser(null); };

  const updateProfile = async (partial) => {
    const u = la.updateProfile(partial);
    setUser(u);
    return u;
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>');
  return ctx;
}
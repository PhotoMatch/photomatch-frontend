import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User, UserRole, PhotographerProfile } from '../types';
import { mockPhotographers } from '../data/mockData';

interface AuthContextType {
  user: User | PhotographerProfile | null;
  role: UserRole | 'GUEST';
  token: string | null;
  login: (role: UserRole) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | PhotographerProfile | null>(() => {
    const saved = localStorage.getItem('photomatch_user');
    return saved ? JSON.parse(saved) : mockPhotographers[0]; // Kezdésként a fotós van bejelentkezve teszteléshez
  });

  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('photomatch_token') || 'mock-jwt-token-12345';
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('photomatch_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('photomatch_user');
    }
  }, [user]);

  const login = (role: UserRole) => {
    if (role === 'PHOTOGRAPHER') {
      setUser(mockPhotographers[0]);
    } else if (role === 'ADMIN') {
      setUser({
        id: 'adm-1',
        name: 'Rendszeradminisztrátor',
        email: 'admin@photomatch.hu',
        role: 'ADMIN',
        createdAt: '2026-01-01',
      });
    } else {
      setUser({
        id: 'usr-1',
        name: 'Teszt Megrendelő',
        email: 'megrendelo@teszt.hu',
        role: 'CLIENT',
        createdAt: '2026-11-01',
      });
    }
    const mockToken = 'mock-jwt-token-' + role.toLowerCase();
    setToken(mockToken);
    localStorage.setItem('photomatch_token', mockToken);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('photomatch_user');
    localStorage.removeItem('photomatch_token');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user ? user.role : 'GUEST',
        token,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

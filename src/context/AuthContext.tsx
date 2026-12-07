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
    if (saved === null) {
      return mockPhotographers[0]; // Kezdésként a fotós van bejelentkezve teszteléshez
    }
    try {
      const parsed = JSON.parse(saved);
      if (!parsed || (parsed.role !== 'PHOTOGRAPHER' && parsed.role !== 'CLIENT' && parsed.role !== 'COMPANY')) {
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState<string | null>(() => {
    const savedUser = localStorage.getItem('photomatch_user');
    if (savedUser === 'null') return null;
    return localStorage.getItem('photomatch_token') || 'mock-jwt-token-12345';
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('photomatch_user', JSON.stringify(user));
    } else {
      localStorage.setItem('photomatch_user', 'null');
    }
  }, [user]);

  const login = (role: UserRole) => {
    if (role === 'PHOTOGRAPHER') {
      setUser(mockPhotographers[0]);
    } else if (role === 'COMPANY') {
      setUser({
        id: 'cmp-1',
        name: 'Apex Studio Kft.',
        companyName: 'Apex Studio Kft.',
        email: 'kapcsolat@apexstudio.hu',
        role: 'COMPANY',
        location: 'Budapest, XI. kerület',
        createdAt: '2026-03-10',
      });
    } else {
      setUser({
        id: 'usr-1',
        name: 'Teszt Magánszemély',
        email: 'megrendelo@teszt.hu',
        role: 'CLIENT',
        location: 'Budapest',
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
    localStorage.setItem('photomatch_user', 'null');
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

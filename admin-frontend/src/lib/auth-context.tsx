'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { api } from './api';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'OWNER' | 'ADMIN' | 'USER';
  avatar?: string;
  lastLoginAt?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Hydrate auth state from cookies
  useEffect(() => {
    const savedToken = Cookies.get('yoters_admin_token');
    const savedUserJson = Cookies.get('yoters_admin_user');

    if (savedToken) {
      setToken(savedToken);
      if (savedUserJson) {
        try {
          setUser(JSON.parse(savedUserJson));
        } catch {
          // ignore parsing error
        }
      }

      // Verify and refresh profile from backend
      api
        .get('/auth/me')
        .then((res) => {
          setUser(res.data);
          Cookies.set('yoters_admin_user', JSON.stringify(res.data), { expires: 7 });
        })
        .catch(() => {
          // Token invalid
          logout();
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setIsLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { accessToken, user: loggedUser } = response.data;

      // Verify that user is OWNER
      if (loggedUser.role !== 'OWNER') {
        return {
          success: false,
          error: 'Access Restricted: This portal is strictly for the platform owner only.',
        };
      }

      setToken(accessToken);
      setUser(loggedUser);

      // Save to cookies (7 days duration)
      Cookies.set('yoters_admin_token', accessToken, { expires: 7, sameSite: 'lax' });
      Cookies.set('yoters_admin_user', JSON.stringify(loggedUser), { expires: 7, sameSite: 'lax' });

      return { success: true };
    } catch (err: any) {
      const message =
        err.response?.data?.message ||
        (err.response?.status === 403
          ? 'Access Denied: Only the platform owner can access this portal.'
          : 'Invalid email or password.');
      return { success: false, error: message };
    }
  };

  const logout = async () => {
    try {
      if (token) {
        await api.post('/auth/logout').catch(() => {});
      }
    } finally {
      setUser(null);
      setToken(null);
      Cookies.remove('yoters_admin_token');
      Cookies.remove('yoters_admin_user');
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
  };

  const refreshProfile = async () => {
    try {
      const res = await api.get('/auth/me');
      setUser(res.data);
      Cookies.set('yoters_admin_user', JSON.stringify(res.data), { expires: 7 });
    } catch {
      // ignore
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        login,
        logout,
        refreshProfile,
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

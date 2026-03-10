'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/app/lib/api-client';

export type UserRole = 'admin' | 'owner' | 'receptionist' | 'housekeeping' | 'maintenance' | 'finance' | 'security';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  tenantId?: string;
}

function mapBackendRoleToFrontend(role: string): UserRole {
  const r = (role || '').toLowerCase().replace('role_', '');
  const map: Record<string, UserRole> = {
    admin: 'admin',
    owner: 'owner',
    property_manager: 'owner',
    reception: 'receptionist',
    receptionist: 'receptionist',
    housekeeping: 'housekeeping',
    maintenance: 'maintenance',
    finance: 'finance',
    security: 'security',
  };
  return map[r] ?? 'receptionist';
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  loginByEmail: (email: string, password: string, verificationCode?: string) => Promise<void>;
  login: (tenantId: string, email: string, password: string, verificationCode?: string) => Promise<void>;
  changePasswordAndLogin: (tenantId: string, email: string, currentPassword: string, newPassword: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  isInitialized: boolean;
  tenantId: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_USER = 'tuliza_user';
const STORAGE_TOKEN = 'token';
const STORAGE_REFRESH = 'refresh_token';
const STORAGE_TENANT = 'tuliza_tenant_id';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  const getDefaultDashboardPath = (role: UserRole): string => {
    switch (role) {
      case 'admin':
        return '/dashboard/admin';
      case 'owner':
        return '/dashboard/owner';
      default:
        return '/dashboard/staff';
    }
  };

  useEffect(() => {
    const initializeAuth = () => {
      try {
        if (typeof window !== 'undefined') {
          const storedUser = localStorage.getItem(STORAGE_USER);
          const token = localStorage.getItem(STORAGE_TOKEN);
          if (storedUser && token) {
            setUser(JSON.parse(storedUser));
          }
        }
      } catch (error) {
        console.error('Failed to restore auth state:', error);
      } finally {
        setIsInitialized(true);
      }
    };

    initializeAuth();
  }, []);

  const loginByEmail = useCallback(
    async (email: string, password: string, verificationCode?: string) => {
      setIsLoading(true);
      try {
        const res = await api.auth.loginByEmail(email, password, verificationCode);
        const frontendRole = mapBackendRoleToFrontend(res.role);
        const u: User = {
          id: String(res.userId),
          email,
          name: email.split('@')[0],
          role: frontendRole,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
          tenantId: res.tenantId,
        };
        setUser(u);
        if (typeof window !== 'undefined') {
          localStorage.setItem(STORAGE_USER, JSON.stringify(u));
          localStorage.setItem(STORAGE_TOKEN, res.accessToken);
          localStorage.setItem(STORAGE_REFRESH, res.refreshToken);
          localStorage.setItem(STORAGE_TENANT, res.tenantId);
        }
        router.push(getDefaultDashboardPath(frontendRole));
      } finally {
        setIsLoading(false);
      }
    },
    [router]
  );

  const login = useCallback(
    async (tenantId: string, email: string, password: string, verificationCode?: string) => {
      setIsLoading(true);
      try {
        const res = await api.auth.login(tenantId, email, password, verificationCode);
        const frontendRole = mapBackendRoleToFrontend(res.role);
        const u: User = {
          id: String(res.userId),
          email,
          name: email.split('@')[0],
          role: frontendRole,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
          tenantId: res.tenantId,
        };
        setUser(u);
        if (typeof window !== 'undefined') {
          localStorage.setItem(STORAGE_USER, JSON.stringify(u));
          localStorage.setItem(STORAGE_TOKEN, res.accessToken);
          localStorage.setItem(STORAGE_REFRESH, res.refreshToken);
          localStorage.setItem(STORAGE_TENANT, res.tenantId);
        }
        router.push(getDefaultDashboardPath(frontendRole));
      } finally {
        setIsLoading(false);
      }
    },
    [router]
  );

  const changePasswordAndLogin = useCallback(
    async (tenantId: string, email: string, currentPassword: string, newPassword: string) => {
      setIsLoading(true);
      try {
        const res = await api.auth.changePassword(tenantId, email, currentPassword, newPassword);
        const frontendRole = mapBackendRoleToFrontend(res.role);
        const u: User = {
          id: String(res.userId),
          email,
          name: email.split('@')[0],
          role: frontendRole,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
          tenantId: res.tenantId,
        };
        setUser(u);
        if (typeof window !== 'undefined') {
          localStorage.setItem(STORAGE_USER, JSON.stringify(u));
          localStorage.setItem(STORAGE_TOKEN, res.accessToken);
          localStorage.setItem(STORAGE_REFRESH, res.refreshToken);
          localStorage.setItem(STORAGE_TENANT, res.tenantId);
        }
        router.push(getDefaultDashboardPath(frontendRole));
      } finally {
        setIsLoading(false);
      }
    },
    [router]
  );

  const logout = useCallback(() => {
    setUser(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_USER);
      localStorage.removeItem(STORAGE_TOKEN);
      localStorage.removeItem(STORAGE_REFRESH);
      localStorage.removeItem(STORAGE_TENANT);
    }
    router.push('/login');
  }, [router]);

  const tenantId = user?.tenantId ?? (typeof window !== 'undefined' ? localStorage.getItem(STORAGE_TENANT) : null);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        loginByEmail,
        login,
        changePasswordAndLogin,
        logout,
        isAuthenticated: !!user,
        isInitialized,
        tenantId,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

'use client';

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { TokenData, UserData, MenuItem } from '@/lib/api/auth';
import { useRouter } from 'next/navigation';

interface AuthContextType {
  user: UserData | null;
  token: TokenData | null;
  menus: MenuItem[];
  login: (token: TokenData, user: UserData, menus: MenuItem[]) => void;
  logout: () => void;
  refresh: (token: TokenData) => void;
  hasPermission: (permissionName: string) => boolean;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserData | null>(null);
  const [token, setToken] = useState<TokenData | null>(null);
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Load data dari localStorage saat inisialisasi
    const tokenData = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    const menuData = localStorage.getItem('menus');

    if (tokenData && userData && menuData) {
      try {
        setToken(JSON.parse(tokenData));
        setUser(JSON.parse(userData));
        setMenus(JSON.parse(menuData));
      } catch (e) {
        console.error('Failed to parse stored auth data', e);
        logout();
      }
    } else {
      router.push('/login');
    }
    setIsLoading(false);
  }, []);

  const login = (tokenData: TokenData, userData: UserData, menuData: MenuItem[]) => {
    localStorage.setItem('token', JSON.stringify(tokenData));
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('menus', JSON.stringify(menuData));

    setToken(tokenData);
    setUser(userData);
    setMenus(menuData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('menus');

    setToken(null);
    setUser(null);
    setMenus([]);
  };

  const refresh = (tokenData: TokenData) => {
    localStorage.setItem('token', JSON.stringify(tokenData));
    setToken(tokenData);
  }

  const hasPermission = (permissionName: string): boolean => {
    if (!user) return false;

    // Check direct permissions
    const hasDirectPermission = user.roles.some(
      r => r.permissions.some(
        p => p.name === permissionName
      )
    );

    if (hasDirectPermission) return true;

    // Check role permissions
    return user.roles.some(role =>
      role.permissions.some(p => p.name === permissionName)
    );
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      menus,
      login,
      logout,
      refresh,
      hasPermission,
      isAuthenticated: !!token?.access_token,
      isLoading,
    }}>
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
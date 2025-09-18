'use client';

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { TokenData, UserData, MenuItem } from '@/lib/api/auth';

interface AuthContextType {
  user: UserData | null;
  token: TokenData | null;
  menus: MenuItem[];
  login: (token: TokenData, user: UserData, menus: MenuItem[]) => void;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserData | null>(null);
  const [token, setToken] = useState<TokenData | null>(null);
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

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

  return (
    <AuthContext.Provider value={{
      user,
      token,
      menus,
      login,
      logout,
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
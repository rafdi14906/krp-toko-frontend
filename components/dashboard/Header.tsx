'use client';

import { FiSearch, FiBell, FiMenu, FiLogOut, FiUser, FiSettings } from 'react-icons/fi';
import { useState, useRef, useEffect } from 'react';
// import { signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { authService } from '@/lib/api/auth';
import { useAuth } from '@/context/AuthContext';
import { getInitials } from '@/lib/stringHelper';

interface HeaderProps {
  toggleSidebar: () => void;
}

export default function Header({ toggleSidebar }: HeaderProps) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { logout, token, user } = useAuth();

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setUserDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    await authService.logout(token?.access_token || '');
          
    // Simpan token dan data user di context + localStorage
    logout();
    router.push('/login');
  };

  return (
    <header className="bg-gray-900 border-b border-gray-700">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Mobile menu button */}
        <button
          type="button"
          className="cursor-pointer md:hidden text-gray-400 hover:text-white focus:outline-none"
          onClick={toggleSidebar}
        >
          <FiMenu size={24} />
        </button>
        
        {/* Search bar */}
        <div className="flex-1 max-w-md mx-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#00a0e9] focus:border-[#00a0e9]"
              placeholder="Search..."
            />
          </div>
        </div>
        
        {/* Right side */}
        <div className="flex items-center space-x-4">
          <button 
            className="p-1 cursor-pointer text-gray-400 hover:text-white rounded-full focus:outline-none relative"
            onClick={() => {/* Notification logic here */}}
          >
            <FiBell size={20} />
            <span className="sr-only">Notifications</span>
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          
          {/* User Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              className="flex items-center cursor-pointer focus:outline-none"
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
            >
              <div className="w-8 h-8 rounded-full bg-[#00a0e9] flex items-center justify-center">
                <span className="text-white text-sm font-medium">{getInitials(user?.name || '')}</span>
              </div>
            </button>
            
            {userDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-md shadow-lg py-1 z-50 border border-gray-700">
                <div className="px-4 py-2 border-b border-gray-700">
                  <p className="text-sm text-white">{(user?.name)?.toUpperCase()}</p>
                  <p className="text-xs text-gray-400">{user?.email}</p>
                </div>
                <a
                  href="#"
                  className="flex items-center px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white"
                >
                  <FiUser className="mr-2" /> Profile
                </a>
                <a
                  href="#"
                  className="flex items-center px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white"
                >
                  <FiSettings className="mr-2" /> Settings
                </a>
                <button
                  onClick={handleLogout}
                  className="cursor-pointer w-full text-left flex items-center px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-red-400"
                >
                  <FiLogOut className="mr-2" /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
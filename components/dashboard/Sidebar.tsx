'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { FiX } from 'react-icons/fi';
import { useAuth } from '@/context/AuthContext';
import { MenuItem } from './MenuItem';
import { getInitials } from '@/lib/stringHelper';

interface SidebarProps {
  isMobileOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isMobileOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { menus, user } = useAuth();

  useEffect(() => {
    onClose();
  }, [pathname]);

  if (!menus || menus.length === 0) return null;

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <div
        id="sidebar"
        className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 border-r border-gray-700
          transform ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'} 
          md:translate-x-0 md:relative transition-transform duration-300 ease-in-out
        `}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-700">
          <h1 className="text-xl font-bold text-[#00a0e9]">TAPE<span className="text-white">CORE</span></h1>
          <button
            className="cursor-pointer md:hidden text-gray-400 hover:text-white"
            onClick={onClose}
          >
            <FiX size={24} />
          </button>
        </div>

        <div className="flex flex-col h-[calc(100%-4rem)]">
          <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
            {menus.map((menu) => (
              <MenuItem key={menu.route} menu={menu} />
            ))}
          </nav>

          <div className="p-4 border-t border-gray-700">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-[#00a0e9] flex items-center justify-center">
                <span className="text-white font-medium">
                  {getInitials(user?.name || '')}
                </span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium">{user?.name?.toUpperCase() || 'User'}</p>
                <p className="text-xs text-gray-400">{user?.email || 'user@example.com'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
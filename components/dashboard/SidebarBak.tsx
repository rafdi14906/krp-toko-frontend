'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  FiHome, 
  FiPackage, 
  FiSettings, 
  FiUsers, 
  FiBarChart2, 
  FiTruck, 
  FiX 
} from 'react-icons/fi';

interface SidebarProps {
  isMobileOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isMobileOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  // Close sidebar when route changes
  useEffect(() => {
    onClose();
  }, [pathname]);

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: <FiHome size={20} /> },
    { name: 'Produksi', href: '/dashboard/production', icon: <FiPackage size={20} /> },
    { name: 'Inventory', href: '/dashboard/inventory', icon: <FiBarChart2 size={20} /> },
    { name: 'Distribusi', href: '/dashboard/distribution', icon: <FiTruck size={20} /> },
    { name: 'Karyawan', href: '/dashboard/employees', icon: <FiUsers size={20} /> },
    { name: 'Pengaturan', href: '/dashboard/settings', icon: <FiSettings size={20} /> },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar (Mobile & Desktop) */}
      <div 
        id="sidebar"
        className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 border-r border-gray-700
          transform ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'} 
          md:translate-x-0 md:relative transition-transform duration-300 ease-in-out
        `}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-700">
          <h1 className="text-xl font-bold text-[#00a0e9]">TAPE<span className="text-white">PRO</span></h1>
          <button 
            className="md:hidden text-gray-400 hover:text-white"
            onClick={onClose} // Fix: Close sidebar when X button is clicked
          >
            <FiX size={24} />
          </button>
        </div>

        <div className="flex flex-col h-[calc(100%-4rem)]">
          <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`
                  flex items-center px-4 py-2 text-sm rounded-md transition-colors
                  ${pathname === item.href 
                    ? 'bg-[#00a0e9]/20 text-[#00a0e9]' 
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }
                `}
              >
                <span className="mr-3">{item.icon}</span>
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Profile Section */}
          <div className="p-4 border-t border-gray-700">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-[#00a0e9] flex items-center justify-center">
                <span className="text-white font-medium">AD</span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium">Admin</p>
                <p className="text-xs text-gray-400">admin@tapepro.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
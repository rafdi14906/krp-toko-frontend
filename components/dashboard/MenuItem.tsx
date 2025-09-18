'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiChevronDown } from 'react-icons/fi';
import { useState } from 'react';
import { SubMenuItem } from './SubMenuItem';
import { usePermissions } from '@/hooks/usePermissions';

interface MenuItemProps {
  menu: {
    name: string;
    icon: string;
    url: string;
    route: string;
    sub_menus?: {
      name: string;
      url: string;
      route: string;
      permission?: string;
    }[];
  };
}

export const MenuItem = ({ menu }: MenuItemProps) => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { canView } = usePermissions();
  
  const subMenus = menu.sub_menus || [];
  const hasSubMenus = subMenus.length > 0;

  // Filter submenu yang accessible
  const accessibleSubMenus = hasSubMenus
    ? subMenus.filter(sub => !sub.permission || canView(sub.permission))
    : [];

  // Menu dengan submenu hanya ditampilkan jika ada minimal satu submenu accessible
  const isAccessible = !hasSubMenus || accessibleSubMenus.length > 0;

  if (!isAccessible) return null;

  const isActive = pathname.startsWith(`/${menu.url}`) || 
                  accessibleSubMenus.some(sub => pathname.startsWith(`/${sub.url}`));

  // Render menu tanpa submenu
  if (!hasSubMenus) {
    return (
      <div className="mb-1">
        <Link
          href={menu.url}
          className={`flex items-center px-4 py-2 text-sm rounded-md ${
            isActive
              ? 'bg-[#00a0e9]/20 text-[#00a0e9]'
              : 'text-gray-300 hover:bg-gray-800 hover:text-white'
          }`}
        >
          <div className="flex items-center">
            <span className={`mr-3 fa-solid ${menu.icon}`}></span>
            {menu.name}
          </div>
        </Link>
      </div>
    );
  }

  // Render menu dengan submenu
  return (
    <div className="mb-1">
      <div
        className={`flex items-center justify-between px-4 py-2 text-sm rounded-md cursor-pointer ${
          isActive
            ? 'bg-[#00a0e9]/20 text-[#00a0e9]'
            : 'text-gray-300 hover:bg-gray-800 hover:text-white'
        }`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center">
          <span className={`mr-3 fa-solid ${menu.icon}`}></span>
          {menu.name}
        </div>
        <FiChevronDown 
          className={`transform transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`} 
        />
      </div>

      {/* Render submenu jika terbuka dan ada submenu accessible */}
      {isOpen && accessibleSubMenus.length > 0 && (
        <div className="pl-8 mt-1 space-y-1">
          {accessibleSubMenus.map((subMenu) => (
            <SubMenuItem
              key={subMenu.route}
              subMenu={subMenu}
              baseRoute={menu.route}
            />
          ))}
        </div>
      )}
    </div>
  );
};
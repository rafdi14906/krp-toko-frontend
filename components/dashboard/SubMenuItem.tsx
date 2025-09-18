'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SubMenuItemProps {
  subMenu: {
    name: string;
    url: string;
    route: string;
    permission?: string;
  };
  baseRoute: string;
}

export const SubMenuItem = ({ subMenu, baseRoute }: SubMenuItemProps) => {
  const pathname = usePathname();
  const isActive = pathname === subMenu.url;

  return (
    <Link
      href={subMenu.url}
      className={`block px-4 py-2 text-sm rounded-md ${
        isActive
          ? 'bg-[#00a0e9]/20 text-[#00a0e9]'
          : 'text-gray-300 hover:bg-gray-800 hover:text-white'
      }`}
    >
      {subMenu.name}
    </Link>
  );
};
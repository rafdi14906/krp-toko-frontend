'use client';
import { useState } from 'react';
import { FiBell } from 'react-icons/fi';
import NotificationList from './NotificationList';
import { notifications } from '@/lib/dummyData-v3';

export default function NotificationBadge() {
  const [isOpen, setIsOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="p-1 text-gray-400 hover:text-white rounded-full focus:outline-none relative"
      >
        <FiBell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        )}
      </button>
      
      {isOpen && <NotificationList onClose={() => setIsOpen(false)} />}
    </div>
  );
}
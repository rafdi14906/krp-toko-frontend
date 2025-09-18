'use client';
import { FiCheck, FiX } from 'react-icons/fi';
import { notifications } from '@/lib/dummyData-v3';

interface NotificationListProps {
  onClose: () => void;
}

export default function NotificationList({ onClose }: NotificationListProps) {
  const [unreadNotifications, setUnreadNotifications] = useState(
    notifications.filter(n => !n.read)
  );

  const markAsRead = (id: number) => {
    // Logika update status notifikasi
    setUnreadNotifications(unreadNotifications.filter(n => n.id !== id));
  };

  return (
    <div className="absolute right-0 mt-2 w-80 bg-gray-800 rounded-md shadow-lg z-50 border border-gray-700">
      <div className="flex justify-between items-center p-3 border-b border-gray-700">
        <h3 className="font-semibold text-gray-100">Notifikasi</h3>
        <button 
          onClick={onClose}
          className="text-gray-400 hover:text-white"
        >
          <FiX size={18} />
        </button>
      </div>
      
      <div className="max-h-96 overflow-y-auto">
        {unreadNotifications.length > 0 ? (
          unreadNotifications.map(notification => (
            <div 
              key={notification.id} 
              className="border-b border-gray-700 last:border-0 hover:bg-gray-750"
            >
              <div className="p-3">
                <div className="flex justify-between">
                  <p className="text-gray-100">{notification.message}</p>
                  <button 
                    onClick={() => markAsRead(notification.id)}
                    className="text-gray-400 hover:text-[#00a0e9] ml-2"
                  >
                    <FiCheck size={16} />
                  </button>
                </div>
                <p className="text-gray-500 text-xs mt-1">
                  {notification.date.toLocaleTimeString('id-ID')}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="p-4 text-center text-gray-400">
            Tidak ada notifikasi baru
          </div>
        )}
      </div>
      
      <div className="p-2 text-center border-t border-gray-700">
        <button className="text-[#00a0e9] text-sm hover:text-[#0088cc]">
          Lihat Semua Notifikasi
        </button>
      </div>
    </div>
  );
}
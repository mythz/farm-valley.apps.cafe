import { useEffect, useState } from 'react';
import { create } from 'zustand';

type Notification = {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
  duration: number;
};

interface NotificationStore {
  notifications: Notification[];
  addNotification: (message: string, type?: Notification['type'], duration?: number) => void;
  removeNotification: (id: string) => void;
}

export const useNotificationStore = create<NotificationStore>((set) => ({
  notifications: [],
  
  addNotification: (message: string, type: Notification['type'] = 'info', duration: number = 3000) => {
    const id = Math.random().toString(36).substr(2, 9);
    const notification: Notification = { id, message, type, duration };
    
    set((state) => ({
      notifications: [...state.notifications, notification],
    }));
    
    setTimeout(() => {
      set((state) => ({
        notifications: state.notifications.filter((n) => n.id !== id),
      }));
    }, duration);
  },
  
  removeNotification: (id: string) => {
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    }));
  },
}));

export function Notifications() {
  const { notifications, removeNotification } = useNotificationStore();

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 space-y-2 pointer-events-none z-50">
      {notifications.map((notification) => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onClose={() => removeNotification(notification.id)}
        />
      ))}
    </div>
  );
}

function NotificationItem({
  notification,
  onClose,
}: {
  notification: Notification;
  onClose: () => void;
}) {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(onClose, 300);
    }, notification.duration - 300);

    return () => clearTimeout(timer);
  }, [notification.duration, onClose]);

  const bgColor = {
    success: 'bg-green-500',
    info: 'bg-blue-500',
    warning: 'bg-yellow-500',
    error: 'bg-red-500',
  }[notification.type];

  const icon = {
    success: '✓',
    info: 'ℹ',
    warning: '⚠',
    error: '✕',
  }[notification.type];

  return (
    <div
      className={`
        ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg
        flex items-center gap-3 min-w-[250px] max-w-[400px]
        pointer-events-auto cursor-pointer
        transition-all duration-300
        ${isExiting ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'}
      `}
      onClick={onClose}
    >
      <span className="text-2xl font-bold">{icon}</span>
      <span className="flex-1 font-medium">{notification.message}</span>
    </div>
  );
}


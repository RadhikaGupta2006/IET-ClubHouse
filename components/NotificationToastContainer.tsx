import React, { useState, useEffect } from 'react';
import { Notification, NotificationType } from '../types';

const Toast: React.FC<{ notification: Notification; onClose: () => void }> = ({ notification, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000); // Auto-dismiss after 5 seconds
    return () => clearTimeout(timer);
  }, [onClose]);

  const getIcon = () => {
    switch (notification.type) {
      case NotificationType.RSVP_SUCCESS: return '✅';
      case NotificationType.EVENT_REMINDER: return '⏰';
      case NotificationType.NEW_ANNOUNCEMENT: return '📢';
      default: return 'ℹ️';
    }
  };

  const getTitle = () => {
    switch (notification.type) {
      case NotificationType.RSVP_SUCCESS: return 'Success!';
      case NotificationType.EVENT_REMINDER: return 'Reminder';
      case NotificationType.NEW_ANNOUNCEMENT: return 'New Announcement';
      default: return 'Notification';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-2xl p-4 w-80 max-w-sm flex items-start space-x-3 animate-fade-in-up">
      <div className="text-2xl">{getIcon()}</div>
      <div className="flex-1">
        <p className="font-bold text-brand-primary">{getTitle()}</p>
        <p className="text-sm text-gray-700">{notification.message}</p>
      </div>
      <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};


interface NotificationToastContainerProps {
    notifications: Notification[];
}

const NotificationToastContainer: React.FC<NotificationToastContainerProps> = ({ notifications }) => {
    const [activeToasts, setActiveToasts] = useState<Notification[]>([]);

    useEffect(() => {
        if(notifications.length > 0) {
            const latestNotification = notifications[0];
            // Avoid adding duplicate toasts
            if (!activeToasts.find(t => t.id === latestNotification.id)) {
                 setActiveToasts(prev => [latestNotification, ...prev].slice(0, 3)); // Show max 3 toasts
            }
        }
    }, [notifications]);

    const removeToast = (id: string) => {
        setActiveToasts(prev => prev.filter(toast => toast.id !== id));
    };

    if (activeToasts.length === 0) {
        return null;
    }

    return (
        <div className="fixed bottom-4 right-4 z-[100] space-y-3">
           {activeToasts.map(notification => (
               <Toast 
                key={notification.id} 
                notification={notification} 
                onClose={() => removeToast(notification.id)}
               />
           ))}
        </div>
    );
};

export default NotificationToastContainer;

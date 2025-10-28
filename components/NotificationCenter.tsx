import React from 'react';
import { Notification, NotificationType } from '../types';

const timeSince = (date: Date) => {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + "y ago";
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + "mo ago";
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + "d ago";
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + "h ago";
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + "m ago";
  return "Just now";
};

const getIconForType = (type: NotificationType) => {
  switch (type) {
    case NotificationType.RSVP_SUCCESS: return '✅';
    case NotificationType.EVENT_REMINDER: return '⏰';
    case NotificationType.NEW_ANNOUNCEMENT: return '📢';
    default: return 'ℹ️';
  }
};

interface NotificationCenterProps {
  notifications: Notification[];
  onClose: () => void;
  onMarkAllAsRead: () => void;
  onClearAll: () => void;
  onNotificationClick: (link: string) => void;
}

const NotificationCenter: React.FC<NotificationCenterProps> = ({ notifications, onClose, onMarkAllAsRead, onClearAll, onNotificationClick }) => {
    
    React.useEffect(() => {
        // Mark as read when the center is opened
        onMarkAllAsRead();
    }, []);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-20 z-50" onClick={onClose}>
            <div 
                className="absolute top-16 right-4 w-full max-w-sm bg-white rounded-lg shadow-2xl border border-gray-200 flex flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                    <h3 className="font-bold text-lg text-gray-800">Notifications</h3>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800">&times;</button>
                </div>

                <div className="flex-grow overflow-y-auto max-h-[60vh]">
                    {notifications.length > 0 ? (
                        notifications.map(notification => {
                            const content = (
                                <>
                                    <span className="text-xl mt-1">{getIconForType(notification.type)}</span>
                                    <div className="flex-1">
                                        <p className="text-sm text-gray-800">{notification.message}</p>
                                        <p className="text-xs text-gray-500 mt-1">{timeSince(notification.timestamp)}</p>
                                    </div>
                                </>
                            );

                            if (notification.link) {
                                return (
                                    <button
                                        key={notification.id}
                                        onClick={() => onNotificationClick(notification.link!)}
                                        className={`w-full text-left p-4 flex items-start space-x-3 border-b border-gray-200 transition-colors duration-200 ${
                                            !notification.isRead ? 'bg-blue-50' : 'bg-transparent'
                                        } hover:bg-gray-100`}
                                    >
                                        {content}
                                    </button>
                                );
                            }

                            return (
                                <div
                                    key={notification.id}
                                    className={`p-4 flex items-start space-x-3 border-b border-gray-200 ${!notification.isRead ? 'bg-blue-50' : 'bg-transparent'}`}
                                >
                                    {content}
                                </div>
                            );
                        })
                    ) : (
                        <div className="p-8 text-center text-gray-500">
                            <p>You have no notifications.</p>
                        </div>
                    )}
                </div>

                {notifications.length > 0 && (
                    <div className="p-2 border-t border-gray-200 text-center">
                        <button 
                            onClick={onClearAll}
                            className="text-sm text-google-red hover:underline font-semibold"
                        >
                            Clear All
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NotificationCenter;
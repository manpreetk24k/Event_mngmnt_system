import { useState, useEffect } from 'react';
import api from '../../utils/api';
import Spinner from '../../components/Spinner';
import EmptyState from '../../components/EmptyState';
import { timeAgo } from '../../utils/helpers';
import { HiOutlineBell, HiOutlineCheckCircle, HiOutlineMegaphone, HiOutlineClock } from 'react-icons/hi2';

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    api.get('/notifications', { signal: controller.signal })
      .then(({ data }) => {
        setNotifications(data.notifications || data.data || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);

  const markRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      setNotifications((prev) => prev.map((n) => n._id === id ? { ...n, isRead: true } : n));
    } catch { /* empty */ }
  };

  const markAllRead = async () => {
    try {
      await api.put('/notifications/read-all');
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch { /* empty */ }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'reminder': return <HiOutlineClock className="w-5 h-5 text-warm-500" />;
      case 'update': return <HiOutlineMegaphone className="w-5 h-5 text-primary-500" />;
      case 'deadline': return <HiOutlineBell className="w-5 h-5 text-red-500" />;
      default: return <HiOutlineBell className="w-5 h-5 text-gray-400" />;
    }
  };

  if (loading) return <Spinner />;

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div>
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-gray-900">Notifications</h1>
          <p className="mt-1 text-gray-500">
            {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up!'}
          </p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="btn-ghost text-sm text-primary-600">
            <HiOutlineCheckCircle className="w-4 h-4 mr-1" /> Mark all read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <EmptyState
          icon={<HiOutlineBell className="w-8 h-8 text-primary-400" />}
          title="No notifications"
          description="You'll see updates about your events and registrations here."
        />
      ) : (
        <div className="space-y-2">
          {notifications.map((notif) => (
            <button
              key={notif._id}
              onClick={() => !notif.isRead && markRead(notif._id)}
              className={`w-full card p-5 flex items-start gap-4 text-left transition-all ${
                notif.isRead ? 'opacity-60' : 'border-l-4 border-l-primary-400'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-cream-100 flex items-center justify-center shrink-0">
                {getIcon(notif.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm ${notif.isRead ? 'text-gray-500' : 'text-gray-800 font-medium'}`}>
                  {notif.message}
                </p>
                <p className="text-xs text-gray-400 mt-1">{timeAgo(notif.createdAt)}</p>
              </div>
              {!notif.isRead && (
                <div className="w-2.5 h-2.5 bg-primary-500 rounded-full shrink-0 mt-1.5" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

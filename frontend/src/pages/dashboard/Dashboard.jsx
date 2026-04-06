import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import Spinner from '../../components/Spinner';
import { formatDate, timeAgo } from '../../utils/helpers';
import {
  HiOutlineCalendarDays, HiOutlineTicket, HiOutlineBell,
  HiOutlinePlusCircle, HiOutlineArrowTrendingUp,
} from 'react-icons/hi2';

export default function Dashboard() {
  const { user, isOrganizer } = useAuth();
  const [stats, setStats] = useState({ events: 0, registrations: 0, notifications: 0 });
  const [recentEvents, setRecentEvents] = useState([]);
  const [recentRegistrations, setRecentRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const promises = [
          api.get('/notifications').catch(() => ({ data: { notifications: [] } })),
          api.get('/registrations/my').catch(() => ({ data: { registrations: [] } })),
        ];
        if (isOrganizer) {
          promises.push(api.get('/events/my-events').catch(() => ({ data: { events: [] } })));
        }

        const results = await Promise.all(promises);
        const notifs = results[0].data.notifications || results[0].data.data || [];
        const regs = results[1].data.registrations || results[1].data.data || [];
        const evts = isOrganizer ? (results[2].data.events || results[2].data.data || []) : [];

        setStats({
          events: evts.length,
          registrations: regs.length,
          notifications: notifs.filter((n) => !n.isRead).length,
        });
        setRecentEvents(evts.slice(0, 3));
        setRecentRegistrations(regs.slice(0, 5));
      } catch { /* empty */ }
      setLoading(false);
    };
    load();
  }, [isOrganizer]);

  if (loading) return <Spinner />;

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-gray-900">
          {greeting()}, {user?.name?.split(' ')[0]}
        </h1>
        <p className="mt-1 text-gray-500">Here's what's happening with your events</p>
      </div>

      {/* Stats Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        {isOrganizer && (
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">My Events</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{stats.events}</p>
              </div>
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                <HiOutlineCalendarDays className="w-6 h-6 text-primary-600" />
              </div>
            </div>
          </div>
        )}
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">My Bookings</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{stats.registrations}</p>
            </div>
            <div className="w-12 h-12 bg-sage-100 rounded-xl flex items-center justify-center">
              <HiOutlineTicket className="w-6 h-6 text-sage-600" />
            </div>
          </div>
        </div>
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Unread Notifications</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{stats.notifications}</p>
            </div>
            <div className="w-12 h-12 bg-warm-100 rounded-xl flex items-center justify-center">
              <HiOutlineBell className="w-6 h-6 text-warm-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      {isOrganizer && (
        <div className="card p-6 mb-8 bg-gradient-to-r from-primary-50 to-warm-50 border-primary-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold text-gray-800">Create a new event</h3>
              <p className="text-sm text-gray-500 mt-1">Start planning your next gathering</p>
            </div>
            <Link to="/dashboard/create-event" className="btn-primary text-sm">
              <HiOutlinePlusCircle className="w-5 h-5 mr-2" /> New Event
            </Link>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Events (Organizer) */}
        {isOrganizer && (
          <div className="card">
            <div className="px-6 py-4 border-b border-cream-200 flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-gray-800">Recent Events</h3>
              <Link to="/dashboard/my-events" className="text-sm text-primary-600 hover:text-primary-700 font-medium">View all</Link>
            </div>
            <div className="divide-y divide-cream-100">
              {recentEvents.length > 0 ? recentEvents.map((evt) => (
                <Link key={evt._id} to={`/events/${evt._id}`} className="flex items-center gap-4 px-6 py-4 hover:bg-cream-50 transition-colors">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center shrink-0">
                    <HiOutlineCalendarDays className="w-5 h-5 text-primary-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{evt.title}</p>
                    <p className="text-xs text-gray-400">{formatDate(evt.date)}</p>
                  </div>
                  <span className={`badge text-xs ${evt.status === 'published' ? 'badge-sage' : 'bg-gray-100 text-gray-600'}`}>
                    {evt.status}
                  </span>
                </Link>
              )) : (
                <div className="px-6 py-8 text-center text-sm text-gray-400">No events yet</div>
              )}
            </div>
          </div>
        )}

        {/* Recent Bookings */}
        <div className="card">
          <div className="px-6 py-4 border-b border-cream-200 flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-gray-800">My Bookings</h3>
            <Link to="/dashboard/my-registrations" className="text-sm text-primary-600 hover:text-primary-700 font-medium">View all</Link>
          </div>
          <div className="divide-y divide-cream-100">
            {recentRegistrations.length > 0 ? recentRegistrations.map((reg) => (
              <Link key={reg._id} to={`/events/${reg.eventId?._id || reg.eventId}`} className="flex items-center gap-4 px-6 py-4 hover:bg-cream-50 transition-colors">
                <div className="w-10 h-10 bg-sage-100 rounded-lg flex items-center justify-center shrink-0">
                  <HiOutlineTicket className="w-5 h-5 text-sage-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{reg.eventId?.title || 'Event'}</p>
                  <p className="text-xs text-gray-400">{timeAgo(reg.registeredAt)}</p>
                </div>
                <span className={`badge text-xs ${reg.status === 'active' ? 'badge-sage' : 'bg-red-100 text-red-600'}`}>
                  {reg.status}
                </span>
              </Link>
            )) : (
              <div className="px-6 py-8 text-center text-sm text-gray-400">No bookings yet</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

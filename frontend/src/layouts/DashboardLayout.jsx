import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';
import { getSocket } from '../utils/socket';
import {
  HiOutlineSquares2X2, HiOutlineCalendarDays, HiOutlinePlusCircle,
  HiOutlineTicket, HiOutlineBell, HiOutlineUser, HiOutlineArrowRightOnRectangle,
  HiOutlineBars3, HiOutlineXMark,
} from 'react-icons/hi2';

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
    isActive
      ? 'bg-primary-100 text-primary-700'
      : 'text-gray-600 hover:bg-cream-100 hover:text-gray-800'
  }`;

export default function DashboardLayout() {
  const { user, logout, isOrganizer } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    const socket = getSocket();
    if (!socket) return;
    const handler = () => setUnread((n) => n + 1);
    socket.on('notification', handler);
    return () => socket.off('notification', handler);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const navItems = [
    { to: '/dashboard', icon: HiOutlineSquares2X2, label: 'Overview', end: true },
    ...(isOrganizer
      ? [
          { to: '/dashboard/my-events', icon: HiOutlineCalendarDays, label: 'My Events' },
          { to: '/dashboard/create-event', icon: HiOutlinePlusCircle, label: 'Create Event' },
        ]
      : []),
    { to: '/dashboard/my-registrations', icon: HiOutlineTicket, label: 'My Bookings' },
    { to: '/dashboard/notifications', icon: HiOutlineBell, label: 'Notifications', badge: unread },
    { to: '/dashboard/profile', icon: HiOutlineUser, label: 'Profile' },
  ];

  const sidebar = (
    <nav className="flex flex-col h-full">
      <div className="p-6 border-b border-cream-200">
        <NavLink to="/" className="font-display text-2xl font-bold text-primary-700">
          MNSS
        </NavLink>
        <p className="text-xs text-gray-400 mt-1">Event Management</p>
      </div>

      <div className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={linkClass}
            onClick={() => setSidebarOpen(false)}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
            {item.badge > 0 && (
              <span className="ml-auto bg-primary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {item.badge > 9 ? '9+' : item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </div>

      <div className="p-4 border-t border-cream-200">
        <div className="flex items-center gap-3 px-4 py-3 mb-2">
          <div className="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-semibold text-sm">
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-800 truncate">{user?.name}</p>
            <p className="text-xs text-gray-400 capitalize">{user?.role}</p>
          </div>
        </div>
        <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-all w-full">
          <HiOutlineArrowRightOnRectangle className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-warm-50">
      <aside className="hidden lg:flex w-64 bg-white border-r border-cream-200 flex-col fixed inset-y-0 z-30">
        {sidebar}
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-black/30" onClick={() => setSidebarOpen(false)} />
          <aside className="fixed inset-y-0 left-0 w-64 bg-white shadow-xl z-50">
            {sidebar}
          </aside>
        </div>
      )}

      <div className="flex-1 lg:ml-64">
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-cream-200 px-4 lg:px-8 h-16 flex items-center gap-4">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden btn-ghost p-2">
            <HiOutlineBars3 className="w-6 h-6" />
          </button>
          <div className="flex-1" />
          <NavLink to="/events" className="btn-ghost text-sm">Browse Events</NavLink>
        </header>

        <div className="p-4 lg:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

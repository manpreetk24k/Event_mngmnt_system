import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { HiOutlineBars3, HiOutlineXMark } from 'react-icons/hi2';

export default function Navbar() {
  // eslint-disable-next-line no-unused-vars
  const { isAuthenticated, user } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-cream-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="font-display text-2xl font-bold text-primary-700">
            MNSS
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="/" end className={({ isActive }) => `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'text-primary-700 bg-primary-50' : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'}`}>
              Home
            </NavLink>
            <NavLink to="/events" className={({ isActive }) => `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'text-primary-700 bg-primary-50' : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'}`}>
              Events
            </NavLink>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn-primary text-sm px-5 py-2.5">
                Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn-ghost text-sm">Sign In</Link>
                <Link to="/register" className="btn-primary text-sm px-5 py-2.5">Get Started</Link>
              </>
            )}
          </div>

          <button onClick={() => setOpen(!open)} className="md:hidden btn-ghost p-2">
            {open ? <HiOutlineXMark className="w-6 h-6" /> : <HiOutlineBars3 className="w-6 h-6" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-4 space-y-1 border-t border-cream-200 pt-3">
            <NavLink to="/" end onClick={() => setOpen(false)} className="block px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-cream-100">
              Home
            </NavLink>
            <NavLink to="/events" onClick={() => setOpen(false)} className="block px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-cream-100">
              Events
            </NavLink>
            {isAuthenticated ? (
              <Link to="/dashboard" onClick={() => setOpen(false)} className="block px-4 py-2.5 rounded-lg text-sm font-medium text-primary-700 bg-primary-50">
                Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="block px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-cream-100">
                  Sign In
                </Link>
                <Link to="/register" onClick={() => setOpen(false)} className="block px-4 py-2.5 rounded-lg text-sm font-medium bg-primary-500 text-white text-center mt-2">
                  Get Started
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

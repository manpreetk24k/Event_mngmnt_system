import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-cream-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link to="/" className="font-display text-2xl font-bold text-primary-700">MNSS</Link>
            <p className="mt-3 text-sm text-gray-500 max-w-sm leading-relaxed">
              Discover and organize memorable events. Connect with your community through shared experiences and passions.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-3">Explore</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><Link to="/events" className="hover:text-primary-600 transition-colors">Browse Events</Link></li>
              <li><Link to="/events?category=music" className="hover:text-primary-600 transition-colors">Music</Link></li>
              <li><Link to="/events?category=tech" className="hover:text-primary-600 transition-colors">Technology</Link></li>
              <li><Link to="/events?category=food" className="hover:text-primary-600 transition-colors">Food & Drink</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-3">Account</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><Link to="/register" className="hover:text-primary-600 transition-colors">Create Account</Link></li>
              <li><Link to="/login" className="hover:text-primary-600 transition-colors">Sign In</Link></li>
              <li><Link to="/dashboard" className="hover:text-primary-600 transition-colors">Dashboard</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-cream-200 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} MNSS Events. Built with care.
        </div>
      </div>
    </footer>
  );
}

import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../utils/api';
import EventCard from '../components/EventCard';
import Spinner from '../components/Spinner';
import { getCategoryIcon } from '../utils/helpers';
import { HiOutlineSparkles, HiOutlineUserGroup, HiOutlineGlobeAlt, HiOutlineHeart } from 'react-icons/hi2';

const CATEGORIES = ['Music', 'Tech', 'Sports', 'Food', 'Art', 'Business', 'Education', 'Social'];

export default function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/events?limit=6&page=1')
      .then(({ data }) => setEvents(data.events || data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-warm-100 via-cream-100 to-primary-50 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-warm-200 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur rounded-full text-sm text-primary-700 font-medium mb-6">
              <HiOutlineSparkles className="w-4 h-4" />
              Discover events near you
            </div>
            <h1 className="font-display text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Create moments<br />
              <span className="text-primary-500">that matter</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-lg">
              Plan unforgettable gatherings, discover local events, and connect with
              people who share your passions. Your next great experience starts here.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/events" className="btn-primary text-base px-8 py-3.5">
                Explore Events
              </Link>
              <Link to="/register" className="btn-outline text-base px-8 py-3.5">
                Start Organizing
              </Link>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 max-w-md">
            {[
              { icon: HiOutlineUserGroup, label: 'Community', value: 'Join local groups' },
              { icon: HiOutlineGlobeAlt, label: 'Discover', value: 'Events near you' },
              { icon: HiOutlineHeart, label: 'Connect', value: 'Meet new people' },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <div className="w-12 h-12 mx-auto bg-white rounded-xl shadow-sm flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-primary-500" />
                </div>
                <p className="mt-2 text-sm font-medium text-gray-800">{item.label}</p>
                <p className="text-xs text-gray-500">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-display text-3xl font-bold text-gray-900 text-center">Browse by category</h2>
        <p className="mt-3 text-gray-500 text-center">Find events that match your interests</p>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              to={`/events?category=${cat.toLowerCase()}`}
              className="card p-5 text-center group hover:border-primary-300"
            >
              <span className="text-3xl">{getCategoryIcon(cat)}</span>
              <p className="mt-2 font-medium text-gray-700 group-hover:text-primary-600">{cat}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Events */}
      <section className="bg-white border-y border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-display text-3xl font-bold text-gray-900">Upcoming events</h2>
              <p className="mt-2 text-gray-500">Don't miss out on these popular gatherings</p>
            </div>
            <Link to="/events" className="btn-outline text-sm hidden sm:inline-flex">View All →</Link>
          </div>

          {loading ? (
            <Spinner />
          ) : events.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <p>No events yet. Be the first to create one!</p>
              <Link to="/register" className="btn-primary mt-4 text-sm">Get Started</Link>
            </div>
          )}

          <div className="mt-8 text-center sm:hidden">
            <Link to="/events" className="btn-outline text-sm">View All Events →</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-primary-500 to-warm-500 rounded-3xl p-10 lg:p-16 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
          </div>
          <div className="relative z-10">
            <h2 className="font-display text-3xl lg:text-4xl font-bold">Ready to create your event?</h2>
            <p className="mt-4 text-lg text-white/80 max-w-md mx-auto">
              Join thousands of organizers who bring people together every day.
            </p>
            <Link to="/register" className="inline-flex items-center justify-center mt-8 px-8 py-3.5 bg-white text-primary-700 font-medium rounded-xl hover:bg-cream-50 transition-all shadow-lg">
              Get Started Free
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

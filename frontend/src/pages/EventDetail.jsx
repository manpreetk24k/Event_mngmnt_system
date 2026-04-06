import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import Spinner from '../components/Spinner';
import { formatDateTime, getCategoryColor, getCategoryIcon, isEventPast } from '../utils/helpers';
import {
  HiOutlineMapPin, HiOutlineCalendar, HiOutlineUsers, HiOutlineClock,
  HiOutlineArrowLeft, HiOutlineUserCircle, HiOutlineCheckCircle,
} from 'react-icons/hi2';

export default function EventDetail() {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [registered, setRegistered] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [eventRes, statsRes] = await Promise.all([
          api.get(`/events/${id}`),
          api.get(`/events/${id}/stats`),
        ]);
        setEvent(eventRes.data.event || eventRes.data.data);
        setStats(statsRes.data.stats || statsRes.data.data);

        if (isAuthenticated) {
          try {
            const { data } = await api.get('/registrations/my');
            const regs = data.registrations || data.data || [];
            const isReg = regs.some((r) => (r.eventId?._id || r.eventId) === id && r.status === 'active');
            setRegistered(isReg);
          } catch { /* empty */ }
        }
      } catch {
        toast.error('Event not found');
        navigate('/events');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, isAuthenticated]);

  const handleRegister = async () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    setActionLoading(true);
    try {
      await api.post(`/events/${id}/register`);
      setRegistered(true);
      setStats((s) => s ? { ...s, registrationCount: s.registrationCount + 1, seatsLeft: s.seatsLeft - 1 } : s);
      toast.success('Registered successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setActionLoading(false);
    }
  };

  const handleCancel = async () => {
    setActionLoading(true);
    try {
      await api.delete(`/events/${id}/register`);
      setRegistered(false);
      setStats((s) => s ? { ...s, registrationCount: s.registrationCount - 1, seatsLeft: s.seatsLeft + 1 } : s);
      toast.success('Registration cancelled');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <Spinner fullScreen />;
  if (!event) return null;

  const past = isEventPast(event.date);
  const seatsLeft = stats?.seatsLeft ?? 0;
  const isOwner = user && (event.organizerId?._id || event.organizerId) === (user._id || user.id);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/events" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600 transition-colors mb-6">
        <HiOutlineArrowLeft className="w-4 h-4" /> Back to Events
      </Link>

      {/* Hero Image */}
      <div className="relative h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden bg-cream-100 mb-8">
        {event.coverImage ? (
          <img src={event.coverImage} alt={event.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-warm-100">
            <span className="text-8xl">{getCategoryIcon(event.category)}</span>
          </div>
        )}
        <div className="absolute top-4 left-4 flex gap-2">
          <span className={`badge ${getCategoryColor(event.category)}`}>{event.category}</span>
          {event.status === 'draft' && <span className="badge bg-gray-800 text-white">Draft</span>}
          {past && <span className="badge bg-red-100 text-red-700">Past Event</span>}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <h1 className="font-display text-3xl lg:text-4xl font-bold text-gray-900">{event.title}</h1>

          {event.organizerId?.name && (
            <div className="flex items-center gap-2 mt-4">
              <HiOutlineUserCircle className="w-5 h-5 text-primary-400" />
              <span className="text-sm text-gray-600">Organized by <strong>{event.organizerId.name}</strong></span>
            </div>
          )}

          <div className="mt-8 prose prose-gray max-w-none">
            <h3 className="font-display text-xl font-semibold text-gray-800">About this event</h3>
            <p className="text-gray-600 leading-relaxed whitespace-pre-wrap mt-3">{event.description}</p>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="card p-6 space-y-5">
            <div className="flex items-start gap-3">
              <HiOutlineCalendar className="w-5 h-5 text-primary-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-medium text-gray-800">Date & Time</p>
                <p className="text-sm text-gray-500">{formatDateTime(event.date)}</p>
                {event.endDate && <p className="text-sm text-gray-400">to {formatDateTime(event.endDate)}</p>}
              </div>
            </div>
            <div className="flex items-start gap-3">
              <HiOutlineMapPin className="w-5 h-5 text-primary-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-medium text-gray-800">Location</p>
                <p className="text-sm text-gray-500">{event.location}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <HiOutlineUsers className="w-5 h-5 text-primary-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-medium text-gray-800">Capacity</p>
                <p className="text-sm text-gray-500">
                  {stats?.registrationCount || 0} / {event.maxAttendees} registered
                </p>
                {seatsLeft > 0 ? (
                  <p className="text-xs text-sage-600 font-medium mt-1">{seatsLeft} spots left</p>
                ) : (
                  <p className="text-xs text-red-500 font-medium mt-1">Fully booked</p>
                )}
              </div>
            </div>

            {/* Capacity Bar */}
            <div className="w-full bg-cream-100 rounded-full h-2">
              <div
                className="bg-primary-400 rounded-full h-2 transition-all"
                style={{ width: `${Math.min(100, ((stats?.registrationCount || 0) / event.maxAttendees) * 100)}%` }}
              />
            </div>

            {/* Action Button */}
            {!isOwner && !past && (
              registered ? (
                <div>
                  <div className="flex items-center gap-2 text-sage-600 mb-3">
                    <HiOutlineCheckCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">You're registered!</span>
                  </div>
                  <button onClick={handleCancel} disabled={actionLoading} className="w-full py-3 px-6 border-2 border-red-200 text-red-600 font-medium rounded-xl hover:bg-red-50 transition-all disabled:opacity-50">
                    {actionLoading ? 'Cancelling...' : 'Cancel Registration'}
                  </button>
                </div>
              ) : (
                <button onClick={handleRegister} disabled={actionLoading || seatsLeft <= 0} className="btn-primary w-full disabled:opacity-50">
                  {actionLoading ? 'Registering...' : seatsLeft <= 0 ? 'Fully Booked' : 'Register Now'}
                </button>
              )
            )}

            {isOwner && (
              <Link to={`/dashboard/edit-event/${event._id}`} className="btn-secondary w-full text-center">
                Edit Event
              </Link>
            )}

            {past && <p className="text-center text-sm text-gray-400">This event has ended</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

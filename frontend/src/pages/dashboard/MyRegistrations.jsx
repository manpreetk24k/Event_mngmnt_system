import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import Spinner from '../../components/Spinner';
import EmptyState from '../../components/EmptyState';
import { formatDate, formatDateTime } from '../../utils/helpers';
import { HiOutlineTicket, HiOutlineXCircle, HiOutlineCalendarDays, HiOutlineMapPin } from 'react-icons/hi2';

export default function MyRegistrations() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(null);

  const fetchRegistrations = async () => {
    try {
      const { data } = await api.get('/registrations/my');
      setRegistrations(data.registrations || data.data || []);
    } catch { /* empty */ }
    setLoading(false);
  };

  useEffect(() => { fetchRegistrations(); }, []);

  const handleCancel = async (eventId) => {
    setCancelling(eventId);
    try {
      await api.delete(`/events/${eventId}/register`);
      setRegistrations((prev) =>
        prev.map((r) => (r.eventId?._id || r.eventId) === eventId ? { ...r, status: 'cancelled' } : r)
      );
      toast.success('Registration cancelled');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel');
    } finally {
      setCancelling(null);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-gray-900">My Bookings</h1>
        <p className="mt-1 text-gray-500">{registrations.length} booking{registrations.length !== 1 ? 's' : ''}</p>
      </div>

      {registrations.length === 0 ? (
        <EmptyState
          icon={<HiOutlineTicket className="w-8 h-8 text-primary-400" />}
          title="No bookings yet"
          description="Browse events and register for ones that interest you."
          action={<Link to="/events" className="btn-primary text-sm">Browse Events</Link>}
        />
      ) : (
        <div className="space-y-4">
          {registrations.map((reg) => {
            const evt = reg.eventId;
            const evtId = evt?._id || evt;
            return (
              <div key={reg._id} className="card p-5">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Link to={`/events/${evtId}`} className="font-semibold text-gray-800 truncate hover:text-primary-600">
                        {evt?.title || 'Event'}
                      </Link>
                      <span className={`badge text-xs ${reg.status === 'active' ? 'badge-sage' : 'bg-red-100 text-red-600'}`}>
                        {reg.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                      {evt?.date && (
                        <span className="flex items-center gap-1">
                          <HiOutlineCalendarDays className="w-4 h-4" /> {formatDate(evt.date)}
                        </span>
                      )}
                      {evt?.location && (
                        <span className="flex items-center gap-1">
                          <HiOutlineMapPin className="w-4 h-4" /> {evt.location}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Registered {formatDateTime(reg.registeredAt)}</p>
                  </div>

                  {reg.status === 'active' && (
                    <button
                      onClick={() => handleCancel(evtId)}
                      disabled={cancelling === evtId}
                      className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-xl hover:bg-red-50 transition-all disabled:opacity-50 shrink-0"
                    >
                      <HiOutlineXCircle className="w-4 h-4" />
                      {cancelling === evtId ? 'Cancelling...' : 'Cancel'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

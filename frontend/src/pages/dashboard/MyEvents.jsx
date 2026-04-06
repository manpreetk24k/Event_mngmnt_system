import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import Spinner from '../../components/Spinner';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/Modal';
import toast from 'react-hot-toast';
import { formatDate } from '../../utils/helpers';
import {
  HiOutlinePlusCircle, HiOutlinePencilSquare, HiOutlineTrash,
  HiOutlineEye, HiOutlineUsers, HiOutlineCalendarDays,
} from 'react-icons/hi2';

export default function MyEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchEvents = async () => {
    try {
      const { data } = await api.get('/events/my-events');
      setEvents(data.events || data.data || []);
    } catch { /* empty */ }
    setLoading(false);
  };

  useEffect(() => { fetchEvents(); }, []);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/events/${deleteTarget._id}`);
      setEvents((prev) => prev.filter((e) => e._id !== deleteTarget._id));
      toast.success('Event deleted');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed');
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-gray-900">My Events</h1>
          <p className="mt-1 text-gray-500">{events.length} event{events.length !== 1 ? 's' : ''}</p>
        </div>
        <Link to="/dashboard/create-event" className="btn-primary text-sm">
          <HiOutlinePlusCircle className="w-5 h-5 mr-2" /> New Event
        </Link>
      </div>

      {events.length === 0 ? (
        <EmptyState
          icon={<HiOutlineCalendarDays className="w-8 h-8 text-primary-400" />}
          title="No events yet"
          description="Create your first event and start building your community."
          action={
            <Link to="/dashboard/create-event" className="btn-primary text-sm">Create Event</Link>
          }
        />
      ) : (
        <div className="space-y-4">
          {events.map((event) => (
            <div key={event._id} className="card p-5 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-gray-800 truncate">{event.title}</h3>
                  <span className={`badge text-xs ${event.status === 'published' ? 'badge-sage' : 'bg-gray-100 text-gray-600'}`}>
                    {event.status}
                  </span>
                </div>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <HiOutlineCalendarDays className="w-4 h-4" /> {formatDate(event.date)}
                  </span>
                  <span className="flex items-center gap-1">
                    <HiOutlineUsers className="w-4 h-4" /> {event.maxAttendees} max
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Link to={`/events/${event._id}`} className="btn-ghost p-2" title="View">
                  <HiOutlineEye className="w-5 h-5" />
                </Link>
                <Link to={`/dashboard/event/${event._id}/registrations`} className="btn-ghost p-2" title="Registrations">
                  <HiOutlineUsers className="w-5 h-5" />
                </Link>
                <Link to={`/dashboard/edit-event/${event._id}`} className="btn-ghost p-2" title="Edit">
                  <HiOutlinePencilSquare className="w-5 h-5" />
                </Link>
                <button onClick={() => setDeleteTarget(event)} className="btn-ghost p-2 text-red-500 hover:bg-red-50" title="Delete">
                  <HiOutlineTrash className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete event?">
        <p className="text-sm text-gray-600 mb-1">
          Are you sure you want to delete <strong>{deleteTarget?.title}</strong>?
        </p>
        <p className="text-xs text-gray-400 mb-6">This action cannot be undone. All registrations will be removed.</p>
        <div className="flex gap-3 justify-end">
          <button onClick={() => setDeleteTarget(null)} className="btn-ghost">Cancel</button>
          <button onClick={handleDelete} disabled={deleting} className="px-5 py-2.5 bg-red-500 text-white rounded-xl text-sm font-medium hover:bg-red-600 disabled:opacity-50">
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </Modal>
    </div>
  );
}

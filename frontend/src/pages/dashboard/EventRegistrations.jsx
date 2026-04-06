import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../utils/api';
import Spinner from '../../components/Spinner';
import EmptyState from '../../components/EmptyState';
import { formatDateTime } from '../../utils/helpers';
import { HiOutlineUsers, HiOutlineArrowDownTray, HiOutlineArrowLeft } from 'react-icons/hi2';

export default function EventRegistrations() {
  const { id } = useParams();
  const [registrations, setRegistrations] = useState([]);
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [regRes, evtRes] = await Promise.all([
          api.get(`/events/${id}/registrations`),
          api.get(`/events/${id}`),
        ]);
        setRegistrations(regRes.data.registrations || regRes.data.data || []);
        setEvent(evtRes.data.event || evtRes.data.data);
      } catch { /* empty */ }
      setLoading(false);
    };
    load();
  }, [id]);

  const handleExport = async () => {
    try {
      const res = await api.get(`/events/${id}/registrations/export`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement('a');
      a.href = url;
      a.download = `registrations-${id}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch {
      // silently fail
    }
  };

  if (loading) return <Spinner />;

  return (
    <div>
      <Link to="/dashboard/my-events" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600 mb-6">
        <HiOutlineArrowLeft className="w-4 h-4" /> Back to My Events
      </Link>

      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-gray-900">Registrations</h1>
          <p className="text-gray-500 mt-1">{event?.title}</p>
          <p className="text-sm text-gray-400 mt-1">{registrations.length} registration{registrations.length !== 1 ? 's' : ''}</p>
        </div>
        {registrations.length > 0 && (
          <button onClick={handleExport} className="btn-outline text-sm">
            <HiOutlineArrowDownTray className="w-4 h-4 mr-2" /> Export CSV
          </button>
        )}
      </div>

      {registrations.length === 0 ? (
        <EmptyState
          icon={<HiOutlineUsers className="w-8 h-8 text-primary-400" />}
          title="No registrations yet"
          description="Share your event to get people signed up."
        />
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-cream-200 bg-cream-50">
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">Attendee</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">Email</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">Registered</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {registrations.map((reg) => (
                  <tr key={reg._id} className="hover:bg-cream-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 text-sm font-semibold">
                          {reg.userId?.name?.charAt(0)?.toUpperCase() || '?'}
                        </div>
                        <span className="text-sm font-medium text-gray-800">{reg.userId?.name || 'Unknown'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">{reg.userId?.email || '—'}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{formatDateTime(reg.registeredAt)}</td>
                    <td className="px-6 py-4">
                      <span className={`badge text-xs ${reg.status === 'active' ? 'badge-sage' : 'bg-red-100 text-red-600'}`}>
                        {reg.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

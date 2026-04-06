import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import Spinner from '../../components/Spinner';

const CATEGORIES = ['Music', 'Tech', 'Sports', 'Food', 'Art', 'Business', 'Education', 'Health', 'Social'];

export default function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: '', description: '', date: '', endDate: '', location: '',
    category: '', maxAttendees: '', coverImage: '', status: 'draft',
  });

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get(`/events/${id}`);
        const e = data.event || data.data;
        setForm({
          title: e.title || '',
          description: e.description || '',
          date: e.date ? new Date(e.date).toISOString().slice(0, 16) : '',
          endDate: e.endDate ? new Date(e.endDate).toISOString().slice(0, 16) : '',
          location: e.location || '',
          category: e.category || '',
          maxAttendees: e.maxAttendees?.toString() || '',
          coverImage: e.coverImage || '',
          status: e.status || 'draft',
        });
      } catch {
        toast.error('Event not found');
        navigate('/dashboard/my-events');
      }
      setLoading(false);
    };
    load();
  }, [id]);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, maxAttendees: Number(form.maxAttendees) };
      if (!payload.endDate) delete payload.endDate;
      if (!payload.coverImage) delete payload.coverImage;
      await api.put(`/events/${id}`, payload);
      toast.success('Event updated!');
      navigate('/dashboard/my-events');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="font-display text-3xl font-bold text-gray-900 mb-2">Edit Event</h1>
      <p className="text-gray-500 mb-8">Update your event details</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Event Title</label>
          <input type="text" value={form.title} onChange={update('title')} required className="input-field" maxLength={200} />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
          <textarea value={form.description} onChange={update('description')} required className="input-field min-h-[150px] resize-y" maxLength={5000} />
          <p className="text-xs text-gray-400 mt-1">{form.description.length}/5000</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Start Date & Time</label>
            <input type="datetime-local" value={form.date} onChange={update('date')} required className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">End Date & Time</label>
            <input type="datetime-local" value={form.endDate} onChange={update('endDate')} className="input-field" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Location</label>
          <input type="text" value={form.location} onChange={update('location')} required className="input-field" />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
            <select value={form.category} onChange={update('category')} required className="input-field">
              <option value="">Select a category</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat.toLowerCase()}>{cat}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Max Attendees</label>
            <input type="number" value={form.maxAttendees} onChange={update('maxAttendees')} required min="1" className="input-field" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Cover Image URL</label>
          <input type="url" value={form.coverImage} onChange={update('coverImage')} placeholder="https://example.com/image.jpg" className="input-field" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Status</label>
          <div className="flex gap-4">
            {[
              { value: 'draft', label: '📝 Draft' },
              { value: 'published', label: '🚀 Published' },
            ].map((opt) => (
              <label
                key={opt.value}
                className={`cursor-pointer flex-1 p-4 rounded-xl border-2 transition-all text-center ${
                  form.status === opt.value ? 'border-primary-400 bg-primary-50' : 'border-cream-200 hover:border-cream-400'
                }`}
              >
                <input type="radio" name="status" value={opt.value} checked={form.status === opt.value} onChange={update('status')} className="sr-only" />
                <div className="font-medium">{opt.label}</div>
              </label>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button type="button" onClick={() => navigate(-1)} className="btn-ghost flex-1">Cancel</button>
          <button type="submit" disabled={saving} className="btn-primary flex-1 disabled:opacity-50">
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}

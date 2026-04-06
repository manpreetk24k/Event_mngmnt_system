import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../utils/api';
import EventCard from '../components/EventCard';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';
import Spinner from '../components/Spinner';
import EmptyState from '../components/EmptyState';
import { HiOutlineFunnel, HiOutlineCalendarDays } from 'react-icons/hi2';

const CATEGORIES = ['All', 'Music', 'Tech', 'Sports', 'Food', 'Art', 'Business', 'Education', 'Health', 'Social'];

export default function Events() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [page, setPage] = useState(Number(searchParams.get('page')) || 1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const params = {};
    if (search) params.search = search;
    if (category !== 'All') params.category = category;
    if (page > 1) params.page = String(page);
    setSearchParams(params, { replace: true });
  }, [search, category, page, setSearchParams]);

  useEffect(() => {
    let cancelled = false;
    const fetchEvents = async () => {
      setLoading(true);
      try {
        const params = { page, limit: 9 };
        if (search) params.search = search;
        if (category && category !== 'All') params.category = category.toLowerCase();
        const { data } = await api.get('/events', { params });
        if (cancelled) return;
        setEvents(data.events || data.data || []);
        setTotalPages(data.pages || 1);
        setTotal(data.total || 0);
      } catch {
        if (!cancelled) setEvents([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchEvents();
    return () => { cancelled = true; };
  }, [page, search, category]);

  const handleSearch = (val) => {
    setSearch(val);
    setPage(1);
  };

  const handleCategory = (cat) => {
    setCategory(cat);
    setPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold text-gray-900">Discover Events</h1>
        <p className="mt-2 text-gray-500">Find your next unforgettable experience</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 mb-8">
        <div className="flex-1">
          <SearchBar value={search} onChange={handleSearch} />
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        <HiOutlineFunnel className="w-5 h-5 text-gray-400 shrink-0" />
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              category === cat
                ? 'bg-primary-500 text-white shadow-sm'
                : 'bg-white text-gray-600 border border-cream-200 hover:border-primary-300 hover:text-primary-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {total > 0 && (
        <p className="text-sm text-gray-500 mb-6">{total} event{total !== 1 ? 's' : ''} found</p>
      )}

      {loading ? (
        <Spinner />
      ) : events.length > 0 ? (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      ) : (
        <EmptyState
          icon={<HiOutlineCalendarDays className="w-8 h-8 text-primary-400" />}
          title="No events found"
          description={search ? `No events match "${search}". Try different keywords.` : 'Check back later for new events.'}
        />
      )}
    </div>
  );
}

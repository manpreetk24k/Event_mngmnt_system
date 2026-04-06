import { Link } from 'react-router-dom';
import { getCategoryColor, getCategoryIcon, formatDate, truncate } from '../utils/helpers';
import { HiOutlineMapPin, HiOutlineCalendar, HiOutlineUsers } from 'react-icons/hi2';

export default function EventCard({ event }) {
  const seatsLeft = event.maxAttendees - (event.registrationCount || 0);

  return (
    <Link to={`/events/${event._id}`} className="card group block">
      <div className="relative h-48 bg-cream-100 overflow-hidden">
        {event.coverImage ? (
          <img
            src={event.coverImage}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-warm-100">
            <span className="text-5xl">{getCategoryIcon(event.category)}</span>
          </div>
        )}
        <span className={`absolute top-3 left-3 badge ${getCategoryColor(event.category)}`}>
          {event.category}
        </span>
        {event.status === 'draft' && (
          <span className="absolute top-3 right-3 badge bg-gray-800 text-white">Draft</span>
        )}
      </div>

      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-1">
          {event.title}
        </h3>
        <p className="mt-1.5 text-sm text-gray-500 line-clamp-2">{truncate(event.description, 100)}</p>

        <div className="mt-4 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <HiOutlineCalendar className="w-4 h-4 text-primary-400 shrink-0" />
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <HiOutlineMapPin className="w-4 h-4 text-primary-400 shrink-0" />
            <span className="truncate">{event.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <HiOutlineUsers className="w-4 h-4 text-primary-400 shrink-0" />
            <span>{seatsLeft > 0 ? `${seatsLeft} seats left` : 'Fully booked'}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

import { format, formatDistanceToNow, isPast, isToday, isTomorrow } from 'date-fns';

export const formatDate = (date) => format(new Date(date), 'MMM d, yyyy');

export const formatDateTime = (date) => format(new Date(date), 'MMM d, yyyy · h:mm a');

export const formatTime = (date) => format(new Date(date), 'h:mm a');

export const timeAgo = (date) => formatDistanceToNow(new Date(date), { addSuffix: true });

export const getEventDateLabel = (date) => {
  const d = new Date(date);
  if (isToday(d)) return 'Today';
  if (isTomorrow(d)) return 'Tomorrow';
  if (isPast(d)) return 'Past';
  return format(d, 'EEE, MMM d');
};

export const isEventPast = (date) => isPast(new Date(date));

export const getCategoryColor = (category) => {
  const colors = {
    music: 'bg-purple-100 text-purple-700',
    tech: 'bg-blue-100 text-blue-700',
    sports: 'bg-green-100 text-green-700',
    food: 'bg-orange-100 text-orange-700',
    art: 'bg-pink-100 text-pink-700',
    business: 'bg-indigo-100 text-indigo-700',
    education: 'bg-teal-100 text-teal-700',
    health: 'bg-red-100 text-red-700',
    social: 'bg-yellow-100 text-yellow-700',
  };
  return colors[category?.toLowerCase()] || 'bg-gray-100 text-gray-700';
};

export const getCategoryIcon = (category) => {
  const icons = {
    music: '🎵', tech: '💻', sports: '⚽', food: '🍽️',
    art: '🎨', business: '💼', education: '📚', health: '🏥', social: '🎉',
  };
  return icons[category?.toLowerCase()] || '📌';
};

export const truncate = (str, len = 120) =>
  str?.length > len ? str.slice(0, len) + '...' : str;

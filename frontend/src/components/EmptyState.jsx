import { HiOutlineExclamationTriangle } from 'react-icons/hi2';

export default function EmptyState({ icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-16 h-16 bg-cream-100 rounded-full flex items-center justify-center mb-4">
        {icon || <HiOutlineExclamationTriangle className="w-8 h-8 text-primary-400" />}
      </div>
      <h3 className="font-display text-xl font-semibold text-gray-800">{title}</h3>
      {description && <p className="mt-2 text-gray-500 max-w-sm">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

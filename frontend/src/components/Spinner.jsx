export default function Spinner({ fullScreen = false, size = 'md' }) {
  const sizes = { sm: 'h-5 w-5', md: 'h-8 w-8', lg: 'h-12 w-12' };
  const spinner = (
    <div className={`${sizes[size]} animate-spin rounded-full border-3 border-cream-300 border-t-primary-500`} />
  );
  if (fullScreen) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-warm-50">
        {spinner}
      </div>
    );
  }
  return <div className="flex items-center justify-center py-12">{spinner}</div>;
}

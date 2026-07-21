export default function Loading({ label = 'Loading…' }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-gray-400">
      <div className="w-8 h-8 border-2 border-gray-200 border-t-blue-500 rounded-full animate-spin mb-3" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

export function ErrorState({ message }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="text-4xl mb-3">⚠️</div>
      <p className="text-gray-700 font-medium mb-1">Something went wrong</p>
      <p className="text-sm text-gray-500 max-w-md">{message}</p>
    </div>
  );
}

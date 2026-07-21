import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function DiscountCard({ discount, actions, to }) {
  const [imgIdx, setImgIdx] = useState(0);
  const images = discount.images ?? [];

  const isExpired = discount.endDate && new Date(discount.endDate) < new Date();
  const isUpcoming =
    discount.startDate && new Date(discount.startDate) > new Date();

  // When `to` is provided, wrap children in a Link; otherwise render inline.
  const Clickable = ({ className, children }) =>
    to ? (
      <Link to={to} className={className}>
        {children}
      </Link>
    ) : (
      <div className={className}>{children}</div>
    );

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      {/* Image carousel */}
      {images.length > 0 ? (
        <div className="relative h-48 bg-gray-100">
          <Clickable className="block w-full h-full">
            <img
              src={images[imgIdx]}
              alt={discount.title}
              className="w-full h-full object-cover"
            />
          </Clickable>
          {images.length > 1 && (
            <div className="absolute bottom-2 right-2 flex gap-1">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setImgIdx(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${i === imgIdx ? 'bg-white' : 'bg-white/50'}`}
                />
              ))}
            </div>
          )}
          {/* Status badge */}
          <div className="absolute top-2 left-2">
            {!discount.active ? (
              <span className="bg-gray-800/70 text-white text-xs px-2 py-1 rounded-full">
                Inactive
              </span>
            ) : isExpired ? (
              <span className="bg-red-500/90 text-white text-xs px-2 py-1 rounded-full">
                Expired
              </span>
            ) : isUpcoming ? (
              <span className="bg-yellow-500/90 text-white text-xs px-2 py-1 rounded-full">
                Upcoming
              </span>
            ) : (
              <span className="bg-green-500/90 text-white text-xs px-2 py-1 rounded-full">
                Active
              </span>
            )}
          </div>
        </div>
      ) : (
        <Clickable className="h-32 bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
          <span className="text-4xl">🏷️</span>
        </Clickable>
      )}

      <div className="p-4">
        {/* Publisher info */}
        <div className="flex items-center gap-2 mb-2">
          <img
            src={discount.publisherAvatar}
            alt={discount.publisherName}
            className="w-6 h-6 rounded-full bg-gray-100"
          />
          <span className="text-xs text-gray-500">{discount.publisherName}</span>
          {discount.category && (
            <span className="ml-auto text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
              {discount.category}
            </span>
          )}
        </div>

        <Clickable className="block">
          <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2 hover:text-blue-600 transition-colors">
            {discount.title}
          </h3>
        </Clickable>
        <p className="text-sm text-gray-500 line-clamp-3 mb-3">
          {discount.description}
        </p>

        {/* Dates */}
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
          <span>📅 {discount.startDate} – {discount.endDate}</span>
        </div>

        {/* Actions slot */}
        {actions && <div className="flex gap-2 pt-2 border-t border-gray-50">{actions}</div>}
      </div>
    </div>
  );
}

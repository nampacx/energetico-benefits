import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import DiscountForm from './DiscountForm';

function statusBadge(discount) {
  const isExpired = discount.endDate && new Date(discount.endDate) < new Date();
  const isUpcoming =
    discount.startDate && new Date(discount.startDate) > new Date();

  if (!discount.active)
    return { label: 'Inactive', className: 'bg-gray-100 text-gray-600' };
  if (isExpired) return { label: 'Expired', className: 'bg-red-100 text-red-700' };
  if (isUpcoming)
    return { label: 'Upcoming', className: 'bg-yellow-100 text-yellow-700' };
  return { label: 'Active', className: 'bg-green-100 text-green-700' };
}

export default function DiscountDetail({ backTo }) {
  const { id } = useParams();
  const { getDiscount, users, isUser, isPublisher, currentUser, updateDiscount } = useApp();
  const [imgIdx, setImgIdx] = useState(0);
  const [editing, setEditing] = useState(false);

  const discount = getDiscount(id);

  if (!discount) {
    return (
      <div className="text-center py-16 text-gray-400">
        <div className="text-5xl mb-3">🔍</div>
        <p className="text-lg font-medium text-gray-600 mb-2">Discount not found</p>
        <p className="text-sm mb-4">It may have been removed or deactivated.</p>
        <Link to={backTo} className="btn-secondary text-sm">
          Back to discounts
        </Link>
      </div>
    );
  }

  const images = discount.images ?? [];
  const publisher = users.find((u) => u.id === discount.publisherId);
  const badge = statusBadge(discount);
  const canEdit = isPublisher && discount.publisherId === currentUser.id;

  return (
    <div className="max-w-4xl">
      {/* Edit modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-6 overflow-y-auto max-h-[90vh]">
            <h2 className="text-lg font-bold text-gray-900 mb-5">Edit Discount</h2>
            <DiscountForm
              initial={discount}
              onSave={(form) => {
                updateDiscount(discount.id, form);
                setEditing(false);
              }}
              onCancel={() => setEditing(false)}
            />
          </div>
        </div>
      )}

      {/* Header: back link + edit action */}
      <div className="flex items-center justify-between mb-4">
        <Link
          to={backTo}
          className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900 transition-colors"
        >
          ← Back to discounts
        </Link>
        {canEdit && (
          <button onClick={() => setEditing(true)} className="btn-primary text-sm">
            Edit
          </button>
        )}
      </div>

      {/* Publisher + Validity */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        {/* Publisher */}
        <div className="card">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">Publisher</h2>
          <div className="flex items-center gap-3">
            <img
              src={discount.publisherAvatar}
              alt={discount.publisherName}
              className="w-12 h-12 rounded-full bg-gray-100 border border-gray-200"
            />
            <div>
              <p className="font-medium text-gray-900">{discount.publisherName}</p>
              {publisher?.address && (
                <p className="text-sm text-gray-500">📍 {publisher.address}</p>
              )}
            </div>
          </div>
        </div>

        {/* Validity */}
        <div className="card">
          <h2 className="text-sm font-semibold text-gray-700 mb-2">Validity</h2>
          <dl className="text-sm space-y-1 text-gray-600">
            <div className="flex gap-2">
              <dt className="font-medium text-gray-500 w-24">Starts</dt>
              <dd>{discount.startDate}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-gray-500 w-24">Ends</dt>
              <dd>{discount.endDate}</dd>
            </div>
            {!isUser && (
              <div className="flex gap-2">
                <dt className="font-medium text-gray-500 w-24">Published</dt>
                <dd>{discount.publishedAt}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Gallery */}
        <div>
          {images.length > 0 ? (
            <>
              <div className="rounded-2xl overflow-hidden bg-gray-100 aspect-[4/3]">
                <img
                  src={images[imgIdx]}
                  alt={discount.title}
                  className="w-full h-full object-cover"
                />
              </div>
              {images.length > 1 && (
                <div className="flex gap-2 mt-3">
                  {images.map((src, i) => (
                    <button
                      key={i}
                      onClick={() => setImgIdx(i)}
                      className={`w-20 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                        i === imgIdx ? 'border-blue-500' : 'border-transparent'
                      }`}
                    >
                      <img
                        src={src}
                        alt={`${discount.title} ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="rounded-2xl aspect-[4/3] bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
              <span className="text-6xl">🏷️</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${badge.className}`}>
              {badge.label}
            </span>
            {discount.category && (
              <span className="text-xs bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full">
                {discount.category}
              </span>
            )}
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-4">{discount.title}</h1>

          <p className="text-gray-600 leading-relaxed whitespace-pre-line">
            {discount.description}
          </p>
        </div>
      </div>
    </div>
  );
}

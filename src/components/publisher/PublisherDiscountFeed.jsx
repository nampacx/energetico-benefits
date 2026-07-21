import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import DiscountCard from '../shared/DiscountCard';
import DiscountForm from '../shared/DiscountForm';

export default function PublisherDiscountFeed() {
  const { currentUser, discounts, addDiscount, updateDiscount, deleteDiscount } = useApp();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingDiscount, setEditingDiscount] = useState(null);

  const myDiscounts = discounts
    .filter((d) => d.publisherId === currentUser.id)
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

  function handleCreate(form) {
    addDiscount(form);
    setShowCreateModal(false);
  }

  function handleEdit(form) {
    updateDiscount(editingDiscount.id, form);
    setEditingDiscount(null);
  }

  function handleDelete(id) {
    if (window.confirm('Delete this discount?')) {
      deleteDiscount(id);
    }
  }

  return (
    <div>
      {/* Create modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-6 overflow-y-auto max-h-[90vh]">
            <h2 className="text-lg font-bold text-gray-900 mb-5">New Discount</h2>
            <DiscountForm onSave={handleCreate} onCancel={() => setShowCreateModal(false)} />
          </div>
        </div>
      )}

      {/* Edit modal */}
      {editingDiscount && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-6 overflow-y-auto max-h-[90vh]">
            <h2 className="text-lg font-bold text-gray-900 mb-5">Edit Discount</h2>
            <DiscountForm
              initial={editingDiscount}
              onSave={handleEdit}
              onCancel={() => setEditingDiscount(null)}
            />
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Discounts</h1>
          <p className="text-sm text-gray-500 mt-1">
            {myDiscounts.length} discount{myDiscounts.length !== 1 ? 's' : ''} created
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <span>+</span> New Discount
        </button>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total', value: myDiscounts.length },
          { label: 'Active', value: myDiscounts.filter((d) => d.active).length },
          { label: 'Inactive', value: myDiscounts.filter((d) => !d.active).length },
        ].map(({ label, value }) => (
          <div key={label} className="card text-center py-4">
            <div className="text-2xl font-bold text-gray-900">{value}</div>
            <div className="text-xs text-gray-500 mt-1">{label}</div>
          </div>
        ))}
      </div>

      {/* Feed */}
      {myDiscounts.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <div className="text-5xl mb-3">🏷️</div>
          <p className="text-lg font-medium text-gray-600 mb-2">No discounts yet</p>
          <p className="text-sm mb-4">Create your first discount to attract customers.</p>
          <button onClick={() => setShowCreateModal(true)} className="btn-primary">
            Create Discount
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {myDiscounts.map((d) => (
            <DiscountCard
              key={d.id}
              discount={d}
              to={`/publisher/discounts/${d.id}`}
              actions={
                <>
                  <button
                    onClick={() => updateDiscount(d.id, { active: !d.active })}
                    className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${
                      d.active
                        ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                        : 'bg-green-100 text-green-700 hover:bg-green-200'
                    }`}
                  >
                    {d.active ? 'Deactivate' : 'Activate'}
                  </button>
                  <button
                    onClick={() => setEditingDiscount(d)}
                    className="text-xs px-3 py-1.5 rounded-lg font-medium bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(d.id)}
                    className="text-xs px-3 py-1.5 rounded-lg font-medium bg-red-100 text-red-700 hover:bg-red-200 transition-colors ml-auto"
                  >
                    Delete
                  </button>
                </>
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}

import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import DiscountCard from '../shared/DiscountCard';
import DiscountForm from '../shared/DiscountForm';
import { CATEGORIES } from '../../data/mockData';

export default function ContentManagement() {
  const { discounts, updateDiscount, deleteDiscount } = useApp();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [editingDiscount, setEditingDiscount] = useState(null);

  const filtered = discounts.filter((d) => {
    const matchSearch =
      d.title.toLowerCase().includes(search.toLowerCase()) ||
      d.description.toLowerCase().includes(search.toLowerCase()) ||
      d.publisherName.toLowerCase().includes(search.toLowerCase());
    const matchCat =
      categoryFilter === 'All' || d.category === categoryFilter;
    return matchSearch && matchCat;
  });

  function handleDelete(id) {
    if (window.confirm('Delete this discount?')) {
      deleteDiscount(id);
    }
  }

  function handleSaveEdit(form) {
    updateDiscount(editingDiscount.id, form);
    setEditingDiscount(null);
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Content Management</h1>

      {editingDiscount && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-6 overflow-y-auto max-h-[90vh]">
            <h2 className="text-lg font-bold text-gray-900 mb-5">Edit Discount</h2>
            <DiscountForm
              initial={editingDiscount}
              onSave={handleSaveEdit}
              onCancel={() => setEditingDiscount(null)}
            />
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <input
          type="text"
          placeholder="Search discounts or publishers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-field max-w-xs"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="input-field max-w-[200px]"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total', value: discounts.length, color: 'text-gray-900' },
          { label: 'Active', value: discounts.filter((d) => d.active).length, color: 'text-green-600' },
          { label: 'Inactive', value: discounts.filter((d) => !d.active).length, color: 'text-gray-500' },
          { label: 'Shown', value: filtered.length, color: 'text-blue-600' },
        ].map(({ label, value, color }) => (
          <div key={label} className="card text-center py-4">
            <div className={`text-2xl font-bold ${color}`}>{value}</div>
            <div className="text-xs text-gray-500 mt-1">{label}</div>
          </div>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <div className="text-5xl mb-3">🏷️</div>
          <p>No discounts match your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((d) => (
            <DiscountCard
              key={d.id}
              discount={d}
              to={`/admin/content/${d.id}`}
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

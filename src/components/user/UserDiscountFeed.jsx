import { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import DiscountCard from '../shared/DiscountCard';
import { CATEGORIES } from '../../data/mockData';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'ending_soon', label: 'Ending Soon' },
];

export default function UserDiscountFeed() {
  const { discounts } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('newest');
  const [showActive, setShowActive] = useState(true);

  const filtered = useMemo(() => {
    let list = discounts.filter((d) => {
      if (showActive && !d.active) return false;
      const matchSearch =
        d.title.toLowerCase().includes(search.toLowerCase()) ||
        d.description.toLowerCase().includes(search.toLowerCase()) ||
        d.publisherName.toLowerCase().includes(search.toLowerCase());
      const matchCat = category === 'All' || d.category === category;
      return matchSearch && matchCat;
    });

    if (sort === 'newest') {
      list = [...list].sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
    } else if (sort === 'oldest') {
      list = [...list].sort((a, b) => new Date(a.publishedAt) - new Date(b.publishedAt));
    } else if (sort === 'ending_soon') {
      list = [...list].sort((a, b) => new Date(a.endDate) - new Date(b.endDate));
    }

    return list;
  }, [discounts, search, category, sort, showActive]);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Discover Discounts</h1>
        <p className="text-sm text-gray-500 mt-1">
          Browse exclusive member offers from our partners.
        </p>
      </div>

      {/* Filters bar */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            <input
              type="text"
              placeholder="Search discounts, publishers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-9"
            />
          </div>

          {/* Category */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input-field sm:w-48"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="input-field sm:w-48"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>

          {/* Active only toggle */}
          <label className="flex items-center gap-2 cursor-pointer shrink-0">
            <input
              type="checkbox"
              checked={showActive}
              onChange={(e) => setShowActive(e.target.checked)}
              className="w-4 h-4 accent-blue-600"
            />
            <span className="text-sm text-gray-700">Active only</span>
          </label>
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-gray-500 mb-4">
        {filtered.length} offer{filtered.length !== 1 ? 's' : ''} found
        {search && <> for &ldquo;<strong>{search}</strong>&rdquo;</>}
        {category !== 'All' && <> in <strong>{category}</strong></>}
      </p>

      {/* Feed */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <div className="text-5xl mb-3">🔍</div>
          <p className="text-lg font-medium text-gray-600 mb-2">No discounts found</p>
          <p className="text-sm">Try adjusting your search or filters.</p>
          {(search || category !== 'All') && (
            <button
              onClick={() => { setSearch(''); setCategory('All'); }}
              className="mt-4 btn-secondary text-sm"
            >
              Clear Filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((d) => (
            <DiscountCard key={d.id} discount={d} to={`/user/discounts/${d.id}`} />
          ))}
        </div>
      )}
    </div>
  );
}

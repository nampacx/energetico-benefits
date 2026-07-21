import { useState } from 'react';
import { sanitizeImgSrc } from '../../utils/sanitize';

export default function ProfileEditor({ user, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: user.name ?? '',
    address: user.address ?? '',
    avatar: user.avatar ?? '',
  });

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave(form);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center gap-4 mb-4">
        <img
          src={sanitizeImgSrc(form.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(form.name)}`)}
          alt={form.name}
          className="w-16 h-16 rounded-full bg-gray-100 border-2 border-gray-200"
        />
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Avatar URL / Image URL
          </label>
          <input
            type="url"
            name="avatar"
            value={form.avatar}
            onChange={handleChange}
            placeholder="https://..."
            className="input-field"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Display Name
        </label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          className="input-field"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Address
        </label>
        <input
          type="text"
          name="address"
          value={form.address}
          onChange={handleChange}
          className="input-field"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button type="submit" className="btn-primary">
          Save Changes
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ROLES } from '../../data/mockData';
import { sanitizeImgSrc } from '../../utils/sanitize';

const roleBadge = {
  [ROLES.ADMIN]: 'badge-admin',
  [ROLES.PUBLISHER]: 'badge-publisher',
  [ROLES.USER]: 'badge-user',
};

const roleLabels = {
  [ROLES.ADMIN]: 'Admin',
  [ROLES.PUBLISHER]: 'Publisher',
  [ROLES.USER]: 'User',
};

function AddUserModal({ onSave, onClose }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    role: ROLES.USER,
    address: '',
  });

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave(form);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-5">Add New User</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input type="text" name="name" value={form.name} onChange={handleChange} required className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} required className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
            <select name="role" value={form.role} onChange={handleChange} className="input-field">
              {Object.entries(roleLabels).map(([v, l]) => (
                <option key={v} value={v}>{l}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <input type="text" name="address" value={form.address} onChange={handleChange} className="input-field" />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="btn-primary">Add User</button>
            <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function UserManagement() {
  const { users, currentUser, addUser, updateUser, deleteUser, setUserActive, assignRole } = useApp();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingRole, setEditingRole] = useState(null); // userId

  const filtered = users.filter((u) => {
    if (u.id === currentUser.id) return false; // don't show self
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'all' || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  function handleAddUser(form) {
    addUser(form);
    setShowAddModal(false);
  }

  function handleDeleteUser(id) {
    if (window.confirm('Delete this user? This will also remove their discounts.')) {
      deleteUser(id);
    }
  }

  return (
    <div>
      {showAddModal && (
        <AddUserModal onSave={handleAddUser} onClose={() => setShowAddModal(false)} />
      )}

      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary sm:ml-auto flex items-center gap-2"
        >
          <span>+</span> Add User
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-4 flex-wrap">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-field max-w-xs"
        />
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="input-field max-w-[150px]"
        >
          <option value="all">All Roles</option>
          {Object.entries(roleLabels).map(([v, l]) => (
            <option key={v} value={v}>{l}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">User</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Email</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Role</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Joined</th>
                <th className="text-right px-4 py-3 font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-gray-400">No users found.</td>
                </tr>
              )}
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={sanitizeImgSrc(u.avatar)}
                        alt={u.name}
                        className="w-8 h-8 rounded-full bg-gray-100"
                      />
                      <span className="font-medium text-gray-900">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{u.email}</td>
                  <td className="px-4 py-3">
                    {editingRole === u.id ? (
                      <select
                        value={u.role}
                        onChange={(e) => {
                          assignRole(u.id, e.target.value);
                          setEditingRole(null);
                        }}
                        onBlur={() => setEditingRole(null)}
                        autoFocus
                        className="input-field py-1 text-xs"
                      >
                        {Object.entries(roleLabels).map(([v, l]) => (
                          <option key={v} value={v}>{l}</option>
                        ))}
                      </select>
                    ) : (
                      <button
                        onClick={() => setEditingRole(u.id)}
                        className={`${roleBadge[u.role]} cursor-pointer`}
                        title="Click to change role"
                      >
                        {roleLabels[u.role]}
                      </button>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className={u.active ? 'badge-active' : 'badge-inactive'}>
                      {u.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{u.createdAt}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setUserActive(u.id, !u.active)}
                        className={`text-xs px-2 py-1 rounded-lg font-medium transition-colors ${
                          u.active
                            ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                            : 'bg-green-100 text-green-700 hover:bg-green-200'
                        }`}
                      >
                        {u.active ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        onClick={() => handleDeleteUser(u.id)}
                        className="text-xs px-2 py-1 rounded-lg font-medium bg-red-100 text-red-700 hover:bg-red-200 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-gray-400 mt-3">
        {filtered.length} user{filtered.length !== 1 ? 's' : ''} shown · Click a role badge to change it
      </p>
    </div>
  );
}

import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import UserManagement from '../components/admin/UserManagement';
import ContentManagement from '../components/admin/ContentManagement';
import ProfileEditor from '../components/shared/ProfileEditor';
import { useApp } from '../context/AppContext';

const navItems = [
  { to: '/admin/users', label: 'Users', icon: '👥' },
  { to: '/admin/content', label: 'Content', icon: '🏷️' },
  { to: '/admin/profile', label: 'My Profile', icon: '👤' },
];

export default function AdminPage() {
  const { currentUser, updateProfile } = useApp();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar title="Admin" />
      <div className="flex flex-1 max-w-7xl mx-auto w-full">
        <Sidebar navItems={navItems} />
        <main className="flex-1 p-6 overflow-auto">
          <Routes>
            <Route path="users" element={<UserManagement />} />
            <Route path="content" element={<ContentManagement />} />
            <Route
              path="profile"
              element={
                <div className="max-w-lg">
                  <h1 className="text-2xl font-bold text-gray-900 mb-6">My Profile</h1>
                  <div className="card">
                    <ProfileEditor
                      user={currentUser}
                      onSave={(updates) => updateProfile(updates)}
                    />
                  </div>
                </div>
              }
            />
            <Route path="*" element={<Navigate to="/admin/users" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import UserDiscountFeed from '../components/user/UserDiscountFeed';
import ProfileEditor from '../components/shared/ProfileEditor';
import { useApp } from '../context/AppContext';

const navItems = [
  { to: '/user/discounts', label: 'Discounts', icon: '🏷️' },
  { to: '/user/profile', label: 'My Profile', icon: '👤' },
];

export default function UserPage() {
  const { currentUser, updateProfile } = useApp();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar title="Member" />
      <div className="flex flex-1 max-w-7xl mx-auto w-full">
        <Sidebar navItems={navItems} />
        <main className="flex-1 p-6 overflow-auto">
          <Routes>
            <Route path="discounts" element={<UserDiscountFeed />} />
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
                  <div className="card mt-4">
                    <h2 className="text-sm font-semibold text-gray-700 mb-2">Account Details</h2>
                    <dl className="text-sm space-y-1 text-gray-600">
                      <div className="flex gap-2">
                        <dt className="font-medium text-gray-500 w-20">Email</dt>
                        <dd>{currentUser.email}</dd>
                      </div>
                      <div className="flex gap-2">
                        <dt className="font-medium text-gray-500 w-20">Member since</dt>
                        <dd>{currentUser.createdAt}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              }
            />
            <Route path="*" element={<Navigate to="/user/discounts" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

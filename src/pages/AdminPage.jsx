import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import UserManagement from '../components/admin/UserManagement';
import ContentManagement from '../components/admin/ContentManagement';
import DiscountDetail from '../components/shared/DiscountDetail';
import Loading, { ErrorState } from '../components/shared/Loading';
import { useApp } from '../context/AppContext';

const navItems = [
  { to: '/admin/users', label: 'Users', icon: '👥' },
  { to: '/admin/content', label: 'Content', icon: '🏷️' },
];

export default function AdminPage() {
  const { loading, error } = useApp();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar title="Admin" />
      <div className="flex flex-1 max-w-7xl mx-auto w-full">
        <Sidebar navItems={navItems} />
        <main className="flex-1 p-6 overflow-auto">
          {loading ? (
            <Loading />
          ) : error ? (
            <ErrorState message={error} />
          ) : (
            <Routes>
              <Route path="users" element={<UserManagement />} />
              <Route path="content" element={<ContentManagement />} />
              <Route
                path="content/:id"
                element={<DiscountDetail backTo="/admin/content" />}
              />
              <Route path="*" element={<Navigate to="/admin/users" replace />} />
            </Routes>
          )}
        </main>
      </div>
    </div>
  );
}

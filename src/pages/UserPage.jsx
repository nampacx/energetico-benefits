import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import UserDiscountFeed from '../components/user/UserDiscountFeed';
import DiscountDetail from '../components/shared/DiscountDetail';
import Loading, { ErrorState } from '../components/shared/Loading';
import { useApp } from '../context/AppContext';

export default function UserPage() {
  const { loading, error } = useApp();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar title="Member" />
      <main className="flex-1 w-full max-w-7xl mx-auto p-6 overflow-auto">
        {loading ? (
          <Loading />
        ) : error ? (
          <ErrorState message={error} />
        ) : (
          <Routes>
            <Route path="discounts" element={<UserDiscountFeed />} />
            <Route
              path="discounts/:id"
              element={<DiscountDetail backTo="/user/discounts" />}
            />
            <Route path="*" element={<Navigate to="/user/discounts" replace />} />
          </Routes>
        )}
      </main>
    </div>
  );
}

import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import PublisherDiscountFeed from '../components/publisher/PublisherDiscountFeed';
import DiscountDetail from '../components/shared/DiscountDetail';

export default function PublisherPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar title="Publisher" />
      <main className="flex-1 w-full max-w-7xl mx-auto p-6 overflow-auto">
        <Routes>
          <Route path="discounts" element={<PublisherDiscountFeed />} />
          <Route
            path="discounts/:id"
            element={<DiscountDetail backTo="/publisher/discounts" />}
          />
          <Route path="*" element={<Navigate to="/publisher/discounts" replace />} />
        </Routes>
      </main>
    </div>
  );
}

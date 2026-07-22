import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';
import PublisherPage from './pages/PublisherPage';
import UserPage from './pages/UserPage';
import { ROLES } from './data/mockData';

function ProtectedRoutes() {
  const { currentUser } = useApp();

  if (!currentUser) return <Navigate to="/login" replace />;

  if (currentUser.role === ROLES.ADMIN) return <Navigate to="/admin" replace />;
  if (currentUser.role === ROLES.PUBLISHER)
    return <Navigate to="/publisher" replace />;
  if (currentUser.role === ROLES.USER) return <Navigate to="/user" replace />;

  return <Navigate to="/login" replace />;
}

function AppRoutes() {
  const { currentUser } = useApp();

  return (
    <Routes>
      <Route
        path="/login"
        element={currentUser ? <ProtectedRoutes /> : <LoginPage />}
      />
      <Route
        path="/admin/*"
        element={
          currentUser?.role === ROLES.ADMIN ? (
            <AdminPage />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/publisher/*"
        element={
          currentUser?.role === ROLES.PUBLISHER ? (
            <PublisherPage />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/user/*"
        element={
          currentUser?.role === ROLES.USER ? (
            <UserPage />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route path="*" element={<ProtectedRoutes />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  );
}

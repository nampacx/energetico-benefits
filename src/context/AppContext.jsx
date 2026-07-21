import { createContext, useContext, useEffect, useState } from 'react';
import { ROLES } from '../data/mockData';
import { api, setAuthToken } from '../api';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [discounts, setDiscounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ── Initial load ────────────────────────────────────────────────────────
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [nextUsers, nextDiscounts] = await Promise.all([
          api.listUsers(),
          api.listDiscounts(),
        ]);
        if (!active) return;
        setUsers(nextUsers);
        setDiscounts(nextDiscounts);
      } catch (err) {
        if (active) setError(err.message ?? 'Failed to load data');
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  // ── Auth ──────────────────────────────────────────────────────────────────
  async function login(role) {
    const { user, token } = await api.login(role);
    setAuthToken(token);
    setCurrentUser(user);
    return user;
  }

  function logout() {
    setAuthToken(null);
    setCurrentUser(null);
  }

  // ── Profile ───────────────────────────────────────────────────────────────
  async function updateProfile(updates) {
    const updated = await api.updateUser(currentUser.id, updates);
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
    setCurrentUser((prev) => ({ ...prev, ...updated }));
    return updated;
  }

  // ── User management (admin) ───────────────────────────────────────────────
  async function addUser(userData) {
    const newUser = await api.createUser(userData);
    setUsers((prev) => [...prev, newUser]);
    return newUser;
  }

  async function updateUser(id, updates) {
    const updated = await api.updateUser(id, updates);
    setUsers((prev) => prev.map((u) => (u.id === id ? updated : u)));
    return updated;
  }

  async function deleteUser(id) {
    await api.deleteUser(id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
    // Mirror the server-side cascade so the UI stays in sync without a refetch.
    setDiscounts((prev) => prev.filter((d) => d.publisherId !== id));
  }

  function setUserActive(id, active) {
    return updateUser(id, { active });
  }

  function assignRole(id, role) {
    return updateUser(id, { role });
  }

  // ── Discounts ─────────────────────────────────────────────────────────────
  async function addDiscount(discountData) {
    const publisher = users.find((u) => u.id === currentUser.id);
    const payload = {
      publisherId: currentUser.id,
      publisherName: publisher?.name ?? currentUser.name,
      publisherAvatar: publisher?.avatar ?? currentUser.avatar,
      ...discountData,
    };
    const newDiscount = await api.createDiscount(payload);
    setDiscounts((prev) => [newDiscount, ...prev]);
    return newDiscount;
  }

  async function updateDiscount(id, updates) {
    const updated = await api.updateDiscount(id, updates);
    setDiscounts((prev) => prev.map((d) => (d.id === id ? updated : d)));
    return updated;
  }

  async function deleteDiscount(id) {
    await api.deleteDiscount(id);
    setDiscounts((prev) => prev.filter((d) => d.id !== id));
  }

  // ── Derived helpers (read from the local cache) ─────────────────────────────
  function getDiscount(id) {
    return discounts.find((d) => d.id === id) ?? null;
  }

  function getPublisherDiscounts(publisherId) {
    return discounts.filter((d) => d.publisherId === publisherId);
  }

  function getActiveDiscounts() {
    return discounts.filter((d) => d.active);
  }

  const isAdmin = currentUser?.role === ROLES.ADMIN;
  const isPublisher = currentUser?.role === ROLES.PUBLISHER;
  const isUser = currentUser?.role === ROLES.USER;

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        discounts,
        loading,
        error,
        isAdmin,
        isPublisher,
        isUser,
        login,
        logout,
        updateProfile,
        addUser,
        updateUser,
        deleteUser,
        setUserActive,
        assignRole,
        addDiscount,
        updateDiscount,
        deleteDiscount,
        getDiscount,
        getPublisherDiscounts,
        getActiveDiscounts,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

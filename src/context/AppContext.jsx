import { createContext, useContext, useState } from 'react';
import { mockUsers, mockDiscounts, demoSessions, ROLES } from '../data/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState(mockUsers);
  const [discounts, setDiscounts] = useState(mockDiscounts);

  // ── Auth ──────────────────────────────────────────────────────────────────
  function login(role) {
    setCurrentUser(demoSessions[role]);
  }

  function logout() {
    setCurrentUser(null);
  }

  // ── Profile ───────────────────────────────────────────────────────────────
  function updateProfile(updates) {
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? { ...u, ...updates } : u))
    );
    setCurrentUser((prev) => ({ ...prev, ...updates }));
  }

  // ── User management (admin) ───────────────────────────────────────────────
  function addUser(userData) {
    const newUser = {
      id: `u${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      active: true,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.name}`,
      ...userData,
    };
    setUsers((prev) => [...prev, newUser]);
    return newUser;
  }

  function updateUser(id, updates) {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...updates } : u))
    );
  }

  function deleteUser(id) {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    setDiscounts((prev) => prev.filter((d) => d.publisherId !== id));
  }

  function setUserActive(id, active) {
    updateUser(id, { active });
  }

  function assignRole(id, role) {
    updateUser(id, { role });
  }

  // ── Discounts ─────────────────────────────────────────────────────────────
  function addDiscount(discountData) {
    const publisher = users.find((u) => u.id === currentUser.id);
    const newDiscount = {
      id: `d${Date.now()}`,
      publisherId: currentUser.id,
      publisherName: publisher?.name ?? currentUser.name,
      publisherAvatar: publisher?.avatar ?? currentUser.avatar,
      publishedAt: new Date().toISOString().split('T')[0],
      active: true,
      ...discountData,
    };
    setDiscounts((prev) => [newDiscount, ...prev]);
    return newDiscount;
  }

  function updateDiscount(id, updates) {
    setDiscounts((prev) =>
      prev.map((d) => (d.id === id ? { ...d, ...updates } : d))
    );
  }

  function deleteDiscount(id) {
    setDiscounts((prev) => prev.filter((d) => d.id !== id));
  }

  // ── Derived helpers ───────────────────────────────────────────────────────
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

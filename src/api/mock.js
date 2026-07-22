// In-memory mock backend.
//
// This simulates the real API surface (see ./index.js) so the app is fully
// usable with no server. It holds a mutable copy of the seed data, adds a
// small artificial latency, and returns deep clones so callers can never
// mutate the "database" directly — exactly how a real HTTP backend behaves.
//
// When a real backend is available, set VITE_API_BASE_URL and this module is
// no longer used; the shapes returned here document what the endpoints in
// ./index.js are expected to return.

import { mockUsers, mockDiscounts, demoSessions } from '../data/mockData';

const LATENCY_MS = 200;

const delay = (ms = LATENCY_MS) => new Promise((resolve) => setTimeout(resolve, ms));
const clone = (value) => JSON.parse(JSON.stringify(value));

// Mutable in-memory "database", seeded from the mock data.
let users = clone(mockUsers);
let discounts = clone(mockDiscounts);

export const mockApi = {
  // ── Auth ──────────────────────────────────────────────────────────────────
  async login(role) {
    await delay();
    const session = demoSessions[role];
    if (!session) throw new Error(`Unknown role: ${role}`);
    const user = users.find((u) => u.id === session.id) ?? session;
    return { user: clone(user), token: `mock-token-${user.id}` };
  },

  // ── Users ─────────────────────────────────────────────────────────────────
  async listUsers() {
    await delay();
    return clone(users);
  },

  async createUser(data) {
    await delay();
    const newUser = {
      id: `u${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      active: true,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.name}`,
      ...data,
    };
    users = [...users, newUser];
    return clone(newUser);
  },

  async updateUser(id, updates) {
    await delay();
    users = users.map((u) => (u.id === id ? { ...u, ...updates } : u));
    const updated = users.find((u) => u.id === id);
    if (!updated) throw new Error(`User not found: ${id}`);
    return clone(updated);
  },

  async deleteUser(id) {
    await delay();
    users = users.filter((u) => u.id !== id);
    // Cascade: a real backend would remove the publisher's discounts too.
    discounts = discounts.filter((d) => d.publisherId !== id);
    return null;
  },

  // ── Discounts ─────────────────────────────────────────────────────────────
  async listDiscounts() {
    await delay();
    return clone(discounts);
  },

  async getDiscount(id) {
    await delay();
    const discount = discounts.find((d) => d.id === id);
    return discount ? clone(discount) : null;
  },

  async createDiscount(data) {
    await delay();
    const newDiscount = {
      id: `d${Date.now()}`,
      publishedAt: new Date().toISOString().split('T')[0],
      active: true,
      ...data,
    };
    discounts = [newDiscount, ...discounts];
    return clone(newDiscount);
  },

  async updateDiscount(id, updates) {
    await delay();
    discounts = discounts.map((d) => (d.id === id ? { ...d, ...updates } : d));
    const updated = discounts.find((d) => d.id === id);
    if (!updated) throw new Error(`Discount not found: ${id}`);
    return clone(updated);
  },

  async deleteDiscount(id) {
    await delay();
    discounts = discounts.filter((d) => d.id !== id);
    return null;
  },
};

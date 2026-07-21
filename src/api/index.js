// Single entry point for all backend calls.
//
// The rest of the app imports `api` from here and never talks to fetch or the
// mock directly. Which implementation is used is decided once, by whether
// VITE_API_BASE_URL is set:
//   - unset  → in-memory mock backend (./mock.js)
//   - set    → real HTTP backend (endpoints below)
//
// To integrate a real backend, implement these routes server-side (or adjust
// the paths/verbs here to match your API). Every method must return the same
// shape the mock returns.

import { request, setAuthToken, USE_MOCK } from './client';
import { mockApi } from './mock';

const httpApi = {
  // Auth — returns { user, token }
  login: (role) => request('/auth/login', { method: 'POST', body: { role } }),

  // Users
  listUsers: () => request('/users'),
  createUser: (data) => request('/users', { method: 'POST', body: data }),
  updateUser: (id, updates) =>
    request(`/users/${id}`, { method: 'PATCH', body: updates }),
  deleteUser: (id) => request(`/users/${id}`, { method: 'DELETE' }),

  // Discounts
  listDiscounts: () => request('/discounts'),
  getDiscount: (id) => request(`/discounts/${id}`),
  createDiscount: (data) => request('/discounts', { method: 'POST', body: data }),
  updateDiscount: (id, updates) =>
    request(`/discounts/${id}`, { method: 'PATCH', body: updates }),
  deleteDiscount: (id) => request(`/discounts/${id}`, { method: 'DELETE' }),
};

export const api = USE_MOCK ? mockApi : httpApi;

export { USE_MOCK, setAuthToken };

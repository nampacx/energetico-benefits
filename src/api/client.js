// Base HTTP client for the backend API.
//
// The base URL is read from the VITE_API_BASE_URL env var. When it is unset,
// `USE_MOCK` is true and the app runs against the in-memory mock backend
// (see ./mock.js), so the demo works with no server. Set VITE_API_BASE_URL in
// a .env file (see .env.example) to talk to a real backend instead.

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '';

export const USE_MOCK = !BASE_URL;

// Auth token, set on login. In mock mode this is unused; against a real API it
// is sent as a Bearer token on every request.
let authToken = null;

export function setAuthToken(token) {
  authToken = token;
}

export async function request(path, { method = 'GET', body, headers } = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      ...headers,
    },
    body: body != null ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(
      `API ${method} ${path} failed (${res.status})${detail ? `: ${detail}` : ''}`
    );
  }

  if (res.status === 204) return null;
  return res.json();
}

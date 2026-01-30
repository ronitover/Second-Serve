/**
 * Backend API base URL for SecondServe.
 * Uses VITE_API_URL in production; falls back to localhost when running dev.
 */
export const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5001';

export function getApiUrl(path) {
  const base = API_BASE_URL.replace(/\/$/, '');
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${base}${p}`;
}

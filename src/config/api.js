/**
 * Base URL for backend API and uploaded static assets.
 * Defaults to same-origin ('') so Vite dev proxy and Express static hosting work across desktop and mobile.
 */
export const API_BASE_URL = (import.meta.env.API_URL || '').replace(/\/+$/, '');

export const apiUrl = (path) => {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${normalizedPath}`;
};

// The only file in the app that calls fetch
const BASE = import.meta.env.VITE_API_URL || '/api';

export class ApiError extends Error {
  constructor(message, status, fieldErrors = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

async function request(path, { method = 'GET', body, signal } = {}) {
  let response;
  try {
    response = await fetch(`${BASE}${path}`, {
      method,
      signal,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new ApiError('Cannot reach the server. Is it running?', 0);
  }

  // The dev proxy or a host answers 502-504 when the API itself is down
  if ([502, 503, 504].includes(response.status)) {
    throw new ApiError('Cannot reach the server. Is it running?', response.status);
  }

  if (response.status === 204) return null;

  const data = await response.json().catch((error) => {
    if (error.name === 'AbortError') throw error;
    return null;
  });

  // fetch does not reject on 4xx/5xx, so check it here
  if (!response.ok) {
    const message = data?.message ?? `Request failed (${response.status})`;
    throw new ApiError(message, response.status, data?.errors);
  }
  return data;
}

const bugPath = (id) => `/bugs/${encodeURIComponent(id)}`;

export const bugsApi = {
  list(filters = {}, signal) {
    const query = new URLSearchParams(Object.entries(filters).filter(([, v]) => v)).toString();
    return request(query ? `/bugs?${query}` : '/bugs', { signal });
  },
  get: (id, signal) => request(bugPath(id), { signal }),
  create: (bug) => request('/bugs', { method: 'POST', body: bug }),
  update: (id, bug) => request(bugPath(id), { method: 'PUT', body: bug }),
  patch: (id, changes) => request(bugPath(id), { method: 'PATCH', body: changes }),
  remove: (id) => request(bugPath(id), { method: 'DELETE' }),
};

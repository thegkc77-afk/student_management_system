const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.message || 'Request failed');
    error.status = response.status;
    throw error;
  }

  return data;
}

export const authApi = {
  register: (payload) =>
    request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  login: (payload) =>
    request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload)
    })
};

export const studentApi = {
  getAll: (params = {}) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && String(value).trim() !== '') {
        query.append(key, String(value).trim());
      }
    });
    const qs = query.toString();
    return request(`/api/students${qs ? `?${qs}` : ''}`);
  },
  getById: (id) => request(`/api/students/${id}`),
  create: (payload) =>
    request('/api/students', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  update: (id, payload) =>
    request(`/api/students/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    }),
  remove: (id) =>
    request(`/api/students/${id}`, {
      method: 'DELETE'
    })
};

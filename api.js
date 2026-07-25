const API_BASE = '/api';

async function apiGet(resource, query = '') {
  const res = await fetch(`${API_BASE}/${resource}${query}`);
  return res.json();
}

async function apiCreate(resource, data) {
  const res = await fetch(`${API_BASE}/${resource}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

async function apiUpdate(resource, id, data) {
  const res = await fetch(`${API_BASE}/${resource}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

async function apiDelete(resource, id) {
  const res = await fetch(`${API_BASE}/${resource}/${id}`, { method: 'DELETE' });
  return res.json();
}

// src/api.js
const BASE = process.env.REACT_APP_API_BASE_URL || '';

async function request(path, opts = {}) {
  const res = await fetch(BASE + path, opts);
  const text = await res.text();
  let body = null;
  try { body = text ? JSON.parse(text) : null; } catch { body = text; }

  if (!res.ok) {
    const err = new Error((body && (body.error || body.message)) || res.statusText);
    err.status = res.status;
    err.body = body;
    throw err;
  }
  return body;
}

export async function listLinks() {
  return request('/api/links');
}

export async function createLink(payload) {
  return request('/api/links', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
}

export async function getLink(code) {
  return request(`/api/links/${encodeURIComponent(code)}`);
}

export async function deleteLink(code) {
  return request(`/api/links/${encodeURIComponent(code)}`, { method: 'DELETE' });
}

// Health endpoint helper (fixed — was missing)
export async function health() {
  return request('/healthz');
}

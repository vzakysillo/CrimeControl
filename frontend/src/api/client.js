const API_BASE = '/api';

function getHeaders(token) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
}

export async function login(email, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Login failed');
  return data;
}

export async function register({ name, email, password, role = 'user' }) {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ name, email, password, role }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Registration failed');
  return data;
}

export async function getApprovedSubmissions() {
  const res = await fetch(`${API_BASE}/submissions`);
  if (!res.ok) throw new Error('Failed to load list');
  return res.json();
}

export async function getSubmissionById(id) {
  const res = await fetch(`${API_BASE}/submissions/${id}`);
  if (!res.ok) throw new Error('Not found');
  return res.json();
}

export async function createSubmission(token, body) {
  const res = await fetch(`${API_BASE}/submissions`, {
    method: 'POST',
    headers: getHeaders(token),
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Create failed');
  return data;
}

export async function getMySubmissions(token) {
  const res = await fetch(`${API_BASE}/submissions/mine`, {
    headers: getHeaders(token),
  });
  if (!res.ok) throw new Error('Failed to load your submissions');
  return res.json();
}

// Moderator
export async function getPendingSubmissions(token) {
  const res = await fetch(`${API_BASE}/submissions/moderator/pending`, {
    headers: getHeaders(token),
  });
  if (!res.ok) throw new Error('Access denied');
  return res.json();
}

export async function getModeratorSubmission(token, id) {
  const res = await fetch(`${API_BASE}/submissions/moderator/${id}`, {
    headers: getHeaders(token),
  });
  if (!res.ok) throw new Error('Not found');
  return res.json();
}

export async function approveSubmission(token, id) {
  const res = await fetch(`${API_BASE}/submissions/moderator/${id}/approve`, {
    method: 'PATCH',
    headers: getHeaders(token),
  });
  if (!res.ok) throw new Error('Error');
  return res.json();
}

export async function rejectSubmission(token, id) {
  const res = await fetch(`${API_BASE}/submissions/moderator/${id}/reject`, {
    method: 'PATCH',
    headers: getHeaders(token),
  });
  if (!res.ok) throw new Error('Error');
  return res.json();
}
const DEFAULT_BASE = '';

/**
 * @param {string} path
 * @param {RequestInit & { params?: Record<string, string> }} [options]
 */
export async function apiRequest(path, options = {}) {
  const { params, ...init } = options;
  let url = `${DEFAULT_BASE}${path}`;

  if (params && Object.keys(params).length) {
    const qs = new URLSearchParams(params);
    url += `?${qs}`;
  }

  const headers = new Headers(init.headers || {});
  if (init.body && !(init.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(url, { ...init, headers });

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`API ${response.status} ${path}: ${text || response.statusText}`);
  }

  if (response.status === 204) return null;

  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return response.json();
  }
  return response.text();
}

export async function apiGet(path, params) {
  return apiRequest(path, { method: 'GET', params });
}

export async function apiPost(path, body) {
  return apiRequest(path, {
    method: 'POST',
    body: body instanceof FormData ? body : JSON.stringify(body),
  });
}

export async function apiPatch(path, body) {
  return apiRequest(path, {
    method: 'PATCH',
    body: JSON.stringify(body),
  });
}

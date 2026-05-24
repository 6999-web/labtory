/** @implements 预留 */
import { apiGet } from '../client.js';
import { API } from '../endpoints.js';

async function tryGet(path, params) {
  try {
    const data = await apiGet(path, params);
    return { ok: true, source: 'api', data, error: null };
  } catch (err) {
    return { ok: false, source: 'fallback', data: null, error: String(err.message || err) };
  }
}

export function fetchTwin() {
  return tryGet(API.devicesTwin);
}

export function fetchEnvironment(spaceId) {
  return tryGet(API.spaceEnvironment(spaceId));
}

export function fetchAlerts(spaceId, limit = 100) {
  return tryGet(API.deviceAlerts, { spaceId, limit: String(limit) });
}

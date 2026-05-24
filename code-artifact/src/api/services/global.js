/** @implements 预留 */
import { apiGet } from '../client.js';
import { API } from '../endpoints.js';

async function tryGet(path) {
  try {
    const data = await apiGet(path);
    return { ok: true, source: 'api', data, error: null };
  } catch (err) {
    return { ok: false, source: 'fallback', data: null, error: String(err.message || err) };
  }
}

export function fetchHealth() {
  return tryGet(API.health);
}

export function fetchTelemetry() {
  return tryGet(API.telemetrySummary);
}

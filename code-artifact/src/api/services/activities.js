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

export function fetchList(params = {}) {
  const query = {};
  if (params.category) query.category = params.category;
  if (params.q) query.q = params.q;
  if (params.limit) query.limit = String(params.limit);
  return tryGet(API.activities, query);
}

export function fetchStats() {
  return tryGet(API.activitiesStats);
}

export function fetchUpcoming(limit = 5) {
  return tryGet(API.activitiesUpcoming, { limit: String(limit) });
}

export function fetchDetail(activityId) {
  return tryGet(API.activityDetail(activityId));
}

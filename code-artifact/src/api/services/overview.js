/** @implements 预留 — 后端未实现时返回 null，页面使用 HTML/Chart 内置数据 */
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

export function fetchSummary() {
  return tryGet(API.overviewSummary);
}

export function fetchCharts() {
  return tryGet(API.overviewCharts);
}

export function fetchRecentActivities(limit = 5) {
  return tryGet(API.overviewRecentActivities, { limit: String(limit) });
}

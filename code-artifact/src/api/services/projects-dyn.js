/** @implements 预留 — 看板/日志/团队/经费 */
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

export function fetchKanban(projectId) {
  return tryGet(API.projectKanban(projectId));
}

export function fetchLogs(projectId, limit = 50) {
  return tryGet(`${API.projectLogs(projectId)}?limit=${limit}`);
}

export function fetchTeam(projectId) {
  return tryGet(API.projectTeam(projectId));
}

export function fetchBudget(projectId) {
  return tryGet(API.projectBudget(projectId));
}

/** @implements 部分对接（四库走 screen）；展览 KPI / 底栏预留 */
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
  return tryGet(API.achievementsSummary);
}

export function fetchFooterContext(tab, subTab) {
  return tryGet(API.achievementsFooter, { tab, subTab });
}

export function fetchBlockchainFeed(limit = 20) {
  return tryGet(API.blockchainFeed, { limit: String(limit) });
}

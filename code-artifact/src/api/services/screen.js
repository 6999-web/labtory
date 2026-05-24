/** @implements 已对接 LabHub */
import { apiGet } from '../client.js';
import { API } from '../endpoints.js';

/**
 * @returns {Promise<import('../types.js').FetchResult>}
 */
export async function fetchScreenData() {
  try {
    const data = await apiGet(API.screenData);
    return { ok: true, source: 'api', data, error: null };
  } catch (err) {
    return { ok: false, source: 'fallback', data: null, error: String(err.message || err) };
  }
}

export async function fetchPapers() {
  try {
    const data = await apiGet(API.papers);
    return { ok: true, source: 'api', data, error: null };
  } catch (err) {
    return { ok: false, source: 'fallback', data: null, error: String(err.message || err) };
  }
}

export async function fetchIntellectualProperty() {
  try {
    const data = await apiGet(API.intellectualProperty);
    return { ok: true, source: 'api', data, error: null };
  } catch (err) {
    return { ok: false, source: 'fallback', data: null, error: String(err.message || err) };
  }
}

export async function fetchCompetitions() {
  try {
    const data = await apiGet(API.competitions);
    return { ok: true, source: 'api', data, error: null };
  } catch (err) {
    return { ok: false, source: 'fallback', data: null, error: String(err.message || err) };
  }
}

export async function fetchProjects() {
  try {
    const data = await apiGet(API.projects);
    return { ok: true, source: 'api', data, error: null };
  } catch (err) {
    return { ok: false, source: 'fallback', data: null, error: String(err.message || err) };
  }
}

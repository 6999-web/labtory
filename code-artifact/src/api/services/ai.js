/** @implements 预留（LabHub POST /api/ai/chat） */
import { apiPost } from '../client.js';
import { API } from '../endpoints.js';

/**
 * @param {string} question
 * @returns {Promise<import('../types.js').FetchResult>}
 */
export async function fetchChatAnswer(question) {
  try {
    const data = await apiPost(API.aiChat, { question });
    return { ok: true, source: 'api', data, error: null };
  } catch (err) {
    return { ok: false, source: 'fallback', data: null, error: String(err.message || err) };
  }
}

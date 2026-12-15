import axios from 'axios';
import { guideDetails, site, summary } from './guideData.js';
import { publicGuide, publicSearch } from './publicGuides.js';

const api = axios.create({ baseURL: site + '/api/2.0', timeout: 15000 });
let sessionKey = '';

// An optional read-only key stays in memory. It goes only to the iFixit API.
export function setSessionKey(value) {
  sessionKey = value.trim();
}

async function request(path, params) {
  const headers = sessionKey ? { Authorization: 'Bearer ' + sessionKey } : {};
  const { data } = await api.get(path, { params, headers });
  return data;
}

function publicAccessNeeded(error) {
  const status = error.response?.status;
  return status === 401 || status === 403 || status >= 500 || !error.response;
}

export async function searchRepairs(query) {
  try {
    const data = await request('/suggest/' + encodeURIComponent(query), { doctypes: 'guide' });
    if (!Array.isArray(data.results)) throw new Error('Invalid search response');
    return data.results.filter(item => item.guideid && item.title).map(summary);
  } catch (error) {
    if (!publicAccessNeeded(error)) throw error;
    return await publicSearch(query);
  }
}

export async function getRepair(item) {
  try {
    const data = await request('/guides/' + item.id);
    if (!data.guideid) throw new Error('Invalid guide response');
    return guideDetails(data);
  } catch (error) {
    if (!publicAccessNeeded(error)) throw error;
    return await publicGuide(item);
  }
}

export async function getRate() {
  const { data } = await axios.get('https://api.frankfurter.dev/v2/rate/USD/CAD', {
    timeout: 12000,
  });
  if (!Number.isFinite(data.rate) || data.rate <= 0) throw new Error('Missing rate');
  return data;
}

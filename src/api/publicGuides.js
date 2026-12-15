import axios from 'axios';
import { parse } from 'node-html-parser';
import { guideDetails, site } from './guideData.js';

// Expo Go reads iFixit directly. The local web preview needs a same-origin
// path for public XML and HTML because browsers enforce CORS.
const base = typeof document === 'undefined' || globalThis.navigator?.product === 'ReactNative'
  ? site : '/guide-preview';
const index = new Map();
const pages = new Map();

async function fetchText(path) {
  const options = { responseType: 'text', timeout: 30000 };
  try {
    const { data } = await axios.get(base + path, options);
    return data;
  } catch (error) {
    // A brief gateway failure can leave a thumbnail blank. Retry it once.
    if (![502, 503, 504].includes(error.response?.status)) throw error;
    await new Promise(resolve => setTimeout(resolve, 850));
    const { data } = await axios.get(base + path, options);
    return data;
  }
}

// Share in-flight downloads, but drop failed requests so Retry starts fresh.
function remember(cache, key, load) {
  if (!cache.has(key)) {
    cache.set(key, load().catch(error => {
      cache.delete(key);
      throw error;
    }));
  }
  return cache.get(key);
}

function simplify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '');
}

export function readIndex(xml) {
  const rows = [];
  const pattern = /<loc>https:\/\/www\.ifixit\.com\/Guide\/([^<]+?)\/(\d+)<\/loc>/g;
  let match;
  while ((match = pattern.exec(xml))) {
    const [, slug, id] = match;
    let title = slug.replace(/\+/g, ' ');
    try { title = decodeURIComponent(title); } catch { continue; }
    rows.push({ id, title, slug, search: simplify(title) });
  }
  if (!rows.length) throw new Error('Guide index unavailable');
  return rows;
}

export function matchesFor(rows, query) {
  const terms = query.toLowerCase().split(/\s+/).map(simplify).filter(Boolean);
  if (!terms.length) return [];
  const phrase = terms.join('');
  const matches = rows.filter(row => terms.every(term => row.search.includes(term)));
  // Prioritize the exact phrase and then short, specific guide titles.
  const score = row => (row.search.includes(phrase) ? 0 : 1000) + row.title.length;
  return matches.sort((a, b) => score(a) - score(b)).slice(0, 20).map(row => ({
    id: row.id,
    title: row.title,
    url: site + '/Guide/' + row.slug + '/' + row.id,
    source: 'iFixit public index',
  }));
}

export async function publicSearch(query) {
  const sections = await Promise.all(['guide', 'guide_2', 'guide_3'].map(section =>
    remember(index, section, async () => readIndex(await fetchText('/sitemap/' + section + '.xml')))
  ));
  return matchesFor(sections.flat(), query);
}

// Read the public guide's inventory only. The illustrated procedure, full
// warnings and compatibility information remain on the original guide.
export function readGuide(html, summary) {
  const page = parse(html, { comment: false });
  const text = selector => page.querySelector(selector)?.text.trim();
  const title = page.querySelector('meta[property="og:title"]')?.getAttribute('content');
  if (!title || !page.querySelector('#guide-intro')) throw new Error('Guide unavailable');

  function products(group) {
    return page.querySelectorAll('.item-list-' + group + ' li').map(row => {
      const label = row.querySelector('.title');
      return {
        text: label?.text.trim(),
        url: label?.getAttribute('href'),
        isoptional: /\bOptional\b/i.test(row.text),
      };
    });
  }

  const image = page.querySelector('meta[property="og:image"]')?.getAttribute('content');
  const details = guideDetails({
    guideid: summary.id, url: summary.url, title,
    image: image?.replace(/\.full$/, '.medium'),
    username: text('.guide-author'),
    difficulty: text('.guide-difficulty')?.replace(/^Difficulty:\s*/i, ''),
    time_required: text('.guide-time-required'),
    tools: products('tools'), parts: products('parts'), kits: products('kits'),
  });
  return { ...details, source: 'iFixit public guide' };
}

export function publicGuide(item) {
  return remember(pages, item.id, async () => {
    const path = item.url.slice(site.length);
    if (!item.url.startsWith(site + '/Guide/') || !/\/\d+$/.test(path)) {
      throw new Error('Invalid guide link');
    }
    return readGuide(await fetchText(path), item);
  });
}

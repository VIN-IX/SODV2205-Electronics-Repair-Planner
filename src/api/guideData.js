export const site = 'https://www.ifixit.com';
export const license = 'https://creativecommons.org/licenses/by-nc-sa/3.0/';

export function absoluteLink(url) {
  if (!url) return null;
  if (/^\/(?!\/)/.test(url)) return site + url;
  return /^https:\/\//i.test(url) ? url : null;
}

function photo(image) {
  if (typeof image === 'string') return absoluteLink(image);
  return absoluteLink(image?.medium || image?.standard || image?.original || image?.thumbnail);
}

export function summary(data) {
  const id = String(data.guideid);
  const url = absoluteLink(data.url);
  return {
    id,
    title: data.title || data.display_title,
    image: photo(data.image),
    url: url?.startsWith(site + '/Guide/') ? url : site + '/Guide/View/' + id,
    author: data.author?.username || data.username,
    source: 'iFixit API',
  };
}

export function timeLabel(data) {
  if (data.time_required?.trim()) return data.time_required.trim();
  const low = Math.ceil(data.time_required_min / 60);
  const high = Math.ceil(data.time_required_max / 60);
  if (low && high && low < high) return low + '–' + high + ' min';
  return low || high ? (low || high) + ' min' : 'No estimate';
}

function supplyList(items, group) {
  return (items || []).filter(item => item.text || item.name).map((item, i) => {
    const name = item.text || item.name;
    const url = absoluteLink(item.url) || absoluteLink(item.wiki_url)
      || site + '/Search?query=' + encodeURIComponent(name);
    return {
      id: group + '-' + name + '-' + i,
      name: (item.quantity > 1 ? item.quantity + ' × ' : '') + name,
      url,
      optional: item.isoptional === true || item.isoptional === 1,
    };
  });
}

export function guideDetails(data) {
  const tools = supplyList(data.tools, 'tool');
  const parts = supplyList(data.parts, 'part');
  return {
    ...summary(data),
    time: timeLabel(data),
    difficulty: data.difficulty || 'Not rated',
    tools: tools.filter(item => !item.optional),
    parts: parts.filter(item => !item.optional),
    extras: [...tools, ...parts].filter(item => item.optional),
    kits: supplyList(data.kits, 'kit'),
  };
}

// Some guides list alternative suppliers or kits for the same part.
// One confirmation covers the compatible parts for the selected device.
export function checklistFor(guide) {
  if (!guide.parts.length) return guide.tools;
  return [...guide.tools, {
    id: 'parts',
    name: guide.parts.length === 1
      ? 'I have the compatible part'
      : 'I have the compatible parts I need',
  }];
}

export function progressFor(items, checked) {
  const missing = items.filter(item => !checked[item.id]);
  return { missing, ready: items.length - missing.length, total: items.length };
}

export function priceInCanada(amount, rate) {
  const input = amount.trim().replace(',', '.');
  if (!/^\d{1,7}(\.\d{0,2})?$/.test(input) || !Number.isFinite(rate) || rate <= 0) return null;
  return (Number(input) * rate).toFixed(2);
}

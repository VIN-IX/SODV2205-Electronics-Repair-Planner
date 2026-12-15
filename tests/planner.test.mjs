import test from 'node:test';
import assert from 'node:assert/strict';
import { checklistFor, progressFor, priceInCanada, timeLabel, guideDetails, absoluteLink } from '../src/api/guideData.js';
import { readGuide, readIndex, matchesFor } from '../src/api/publicGuides.js';

test('time estimates use the supplied text or convert seconds to minutes', () => {
  assert.equal(timeLabel({ time_required: '1 hour' }), '1 hour');
  assert.equal(timeLabel({ time_required_min: 120, time_required_max: 300 }), '2–5 min');
  assert.equal(timeLabel({}), 'No estimate');
});

test('multiple part options require just one confirmation and optional tools are separate', () => {
  const details = guideDetails({
    tools: [{ text: 'A', quantity: 2 }, { text: 'B', isoptional: true }],
    parts: [{ text: 'C' }, { text: 'D' }],
  });
  assert.equal(details.tools[0].name, '2 × A');
  assert.equal(details.extras.length, 1);
  const items = checklistFor(details);
  assert.equal(items.length, 2);
  const status = progressFor(items, { parts: true });
  assert.equal(status.ready, 1);
  assert.deepEqual(status.missing, details.tools);
});

test('missing inventory never adds a fake part', () => {
  assert.deepEqual(checklistFor(guideDetails({})), []);
});

test('public index handles spaces, punctuation, unrelated results and empty searches', () => {
  const rows = readIndex('<loc>https://www.ifixit.com/Guide/ABC-X+Switch/7</loc>');
  assert.equal(matchesFor(rows, 'abcx switch')[0].title, 'ABC-X Switch');
  assert.deepEqual(matchesFor(rows, 'abc battery'), []);
  assert.deepEqual(matchesFor(rows, '!!'), []);
  assert.throws(() => readIndex('<html></html>'));
});

test('non-guide pages return an error, not a complete checklist', () => {
  assert.throws(() => readGuide('<h1>Not found</h1>', { id: '7' }));
});

test('links allow an iFixit path or HTTPS only', () => {
  assert.equal(absoluteLink('/Item/A'), 'https://www.ifixit.com/Item/A');
  assert.equal(absoluteLink('javascript:void(0)'), null);
  assert.equal(absoluteLink('//example.org'), null);
});

test('price check handles cents, decimal commas, blanks and negative amounts', () => {
  assert.equal(priceInCanada('10.50', 1.4), '14.70');
  assert.equal(priceInCanada('10,50', 1.4), '14.70');
  assert.equal(priceInCanada('', 1.4), null);
  assert.equal(priceInCanada('-1', 1.4), null);
});

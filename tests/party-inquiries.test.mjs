import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validatePartyInquiry } from '../app/lib/party-inquiries.ts';

const now = new Date('2026-10-26T18:00:00Z');
function inquiry(overrides = {}) {
  const values = { name: 'Test Guest', email: 'guest@example.com', phone: '802-555-0100', date: '2026-11-20', time: '18:00', guests: '40', occasion: 'Celebration', message: 'A group dinner.', ...overrides };
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

test('accepts parties larger than fourteen without implying a capacity', () => {
  assert.equal(validatePartyInquiry(inquiry(), now).value?.guests, 40);
});
test('rejects invalid calendar dates and dates in the past', () => {
  for (const date of ['2026-02-30', '2026-10-25', 'invalid']) assert.ok(validatePartyInquiry(inquiry({ date }), now).error);
});
test('uses Vermont time around UTC midnight', () => {
  assert.ok(validatePartyInquiry(inquiry({ date: '2026-10-26' }), new Date('2026-10-27T01:00:00Z')).value);
});
test('rejects malformed contact details, guest counts, and times', () => {
  for (const overrides of [{ email: 'bad' }, { phone: 'abc' }, { guests: '0' }, { guests: '2.5' }, { guests: 'NaN' }, { time: '25:30' }, { message: '' }, { message: 'x'.repeat(3001) }]) assert.ok(validatePartyInquiry(inquiry(overrides), now).error);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addBookingDays,
  createBookingRequest,
  createBookingEmailHref,
  todayInVietnam,
  validateBooking,
} from '../lib/booking.ts';

const now = new Date('2026-11-27T05:00:00Z');
const rooms = [
  { id: 'standard-double', capacity: 2, pricePerNight: 200_000 },
  { id: 'family-suite', capacity: 4, pricePerNight: 500_000 },
];
const request = {
  arrival: '2026-11-27',
  departure: '2026-11-29',
  guests: '2',
  roomId: 'standard-double',
};

test('uses the property date when UTC is still on the previous day', () => {
  assert.equal(todayInVietnam(new Date('2026-11-26T16:59:59Z')), '2026-11-26');
  assert.equal(todayInVietnam(new Date('2026-11-26T17:00:00Z')), '2026-11-27');
  const result = validateBooking(
    { ...request, arrival: '2026-11-26' },
    rooms,
    new Date('2026-11-26T17:00:00Z'),
  );
  assert.equal(result.valid, false);
  if (!result.valid) assert.equal(result.errors.arrival, 'pastArrival');
});

test('calculates calendar nights and the estimate from the selected room', () => {
  const result = validateBooking(request, rooms, now);
  assert.equal(result.valid, true);
  if (result.valid) {
    assert.equal(result.booking.nights, 2);
    assert.equal(result.booking.estimatedTotal, 400_000);
    assert.equal(result.booking.guests, 2);
  }
});

test('rejects non-existent dates instead of silently rolling into the next month', () => {
  for (const arrival of ['2027-02-29', '2026-11-31', '2026-13-01', '27/11/2026']) {
    const result = validateBooking({ ...request, arrival }, rooms, now);
    assert.equal(result.valid, false, arrival);
    if (!result.valid) assert.equal(result.errors.arrival, 'invalidDate', arrival);
  }
});

test('handles leap years and stays crossing month or year boundaries', () => {
  const leap = validateBooking(
    { ...request, arrival: '2028-02-28', departure: '2028-03-01' },
    rooms,
    now,
  );
  assert.equal(leap.valid, true);
  if (leap.valid) assert.equal(leap.booking.nights, 2);
  assert.equal(addBookingDays('2028-02-28', 1), '2028-02-29');
  assert.equal(addBookingDays('2026-12-31', 1), '2027-01-01');
  assert.equal(addBookingDays('2027-02-29', 1), '');
});

test('departure must follow arrival and the online planner allows at most 30 nights', () => {
  for (const departure of ['2026-11-27', '2026-11-26']) {
    const result = validateBooking({ ...request, departure }, rooms, now);
    assert.equal(result.valid, false);
    if (!result.valid) assert.equal(result.errors.departure, 'departureAfterArrival');
  }
  assert.equal(validateBooking({ ...request, departure: '2026-12-27' }, rooms, now).valid, true);
  const longStay = validateBooking({ ...request, departure: '2026-12-28' }, rooms, now);
  assert.equal(longStay.valid, false);
  if (!longStay.valid) assert.equal(longStay.errors.departure, 'stayTooLong');
});

test('requires a room from the published catalogue', () => {
  for (const roomId of ['', 'fake-room', '__proto__']) {
    const result = validateBooking({ ...request, roomId }, rooms, now);
    assert.equal(result.valid, false);
    if (!result.valid) assert.ok(result.errors.roomId);
  }
});

test('requires positive whole guests within the room capacity', () => {
  for (const guests of ['', '0', '-1', '1.5', '1e1', 'NaN', 'Infinity', '9007199254740992']) {
    const result = validateBooking({ ...request, guests }, rooms, now);
    assert.equal(result.valid, false, guests);
    if (!result.valid) assert.ok(result.errors.guests, guests);
  }
  const overCapacity = validateBooking({ ...request, guests: '3' }, rooms, now);
  assert.equal(overCapacity.valid, false);
  if (!overCapacity.valid) assert.equal(overCapacity.errors.guests, 'overCapacity');
  assert.equal(
    validateBooking({ ...request, guests: '4', roomId: 'family-suite' }, rooms, now).valid,
    true,
  );
});

test('does not estimate when dates are missing or a catalogue entry is invalid', () => {
  const missing = validateBooking({ ...request, arrival: '', departure: '' }, rooms, now);
  assert.equal(missing.valid, false);
  if (!missing.valid) {
    assert.equal(missing.errors.arrival, 'required');
    assert.equal(missing.errors.departure, 'required');
  }
  const invalidCatalogue = validateBooking(request, [{ ...rooms[0], pricePerNight: -1 }], now);
  assert.equal(invalidCatalogue.valid, false);
  if (!invalidCatalogue.valid) assert.equal(invalidCatalogue.errors.roomId, 'invalidRoom');
});

test('creates bilingual handoff text asking reception to confirm the request', () => {
  const result = validateBooking(request, rooms, now);
  assert.equal(result.valid, true);
  if (!result.valid) return;
  const args = { booking: result.booking, propertyName: 'Hương Giang', roomName: 'Standard' };
  const vi = createBookingRequest({ ...args, locale: 'vi' });
  const en = createBookingRequest({ ...args, locale: 'en' });
  assert.match(vi, /1 phòng/);
  assert.match(vi, /2 đêm/);
  assert.match(vi, /400/);
  assert.match(vi, /xác nhận phòng trống, giá cuối cùng/);
  assert.match(en, /1 room/);
  assert.match(en, /2 nights/);
  assert.match(en, /confirm availability, the final price and booking terms/);
});

test('opens a draft for the confirmed recipient with encoded subject and body', () => {
  const subject = 'Hỏi phòng tại Hương Giang & ngày đến';
  const body = 'Xin chào!\nNgày nhận: 27/11/2026\n2 khách & 1 phòng?';
  const href = createBookingEmailHref(' huonggiangcoffeeandhotel@gmail.com ', subject, body);
  assert.ok(href.startsWith('mailto:huonggiangcoffeeandhotel@gmail.com?'));
  const query = new URLSearchParams(href.slice(href.indexOf('?') + 1));
  assert.equal(query.get('subject'), subject);
  assert.equal(query.get('body'), body);
  assert.equal([...query].length, 2);
  for (const email of [undefined, '', ' ', 'not-an-email', 'test@example.com\r\nBcc:bad@example.com']) {
    assert.equal(createBookingEmailHref(email, subject, body), null);
  }
});

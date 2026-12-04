import type { RoomId } from '../data/rooms';
import type { Locale } from './i18n/config';

const DAY_MS = 24 * 60 * 60 * 1000;
export const MAX_STAY_NIGHTS = 30;
export const BOOKING_TIME_ZONE = 'Asia/Ho_Chi_Minh';

export type BookingRoom = {
  id: RoomId;
  capacity: number;
  pricePerNight: number;
};

export type BookingInput = {
  arrival: string;
  departure: string;
  guests: string | number;
  roomId: string;
};

export type BookingField = keyof BookingInput;
export type BookingError =
  | 'required'
  | 'invalidDate'
  | 'pastArrival'
  | 'departureAfterArrival'
  | 'stayTooLong'
  | 'invalidGuests'
  | 'overCapacity'
  | 'invalidRoom';
export type BookingErrors = Partial<Record<BookingField, BookingError>>;

export type BookingEstimate = {
  roomId: RoomId;
  arrival: string;
  departure: string;
  guests: number;
  nights: number;
  pricePerNight: number;
  estimatedTotal: number;
};

export type BookingValidation =
  | { valid: true; booking: BookingEstimate }
  | { valid: false; errors: BookingErrors };

/** A calendar day, without applying the browser's local time zone. */
function calendarDay(value: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const timestamp = Date.parse(`${value}T00:00:00.000Z`);
  if (!Number.isFinite(timestamp)) return null;
  if (new Date(timestamp).toISOString().slice(0, 10) !== value) return null;
  return timestamp / DAY_MS;
}

/** The property's calendar date, including for visitors outside Vietnam. */
export function todayInVietnam(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: BOOKING_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((entry) => entry.type === type)?.value ?? '';
  return `${part('year')}-${part('month')}-${part('day')}`;
}

export function addBookingDays(value: string, days: number): string {
  const day = calendarDay(value);
  if (day === null || !Number.isInteger(days)) return '';
  const result = new Date((day + days) * DAY_MS);
  return Number.isFinite(result.getTime()) ? result.toISOString().slice(0, 10) : '';
}

export function validateBooking(
  input: BookingInput,
  availableRooms: readonly BookingRoom[],
  now: Date = new Date(),
): BookingValidation {
  const errors: BookingErrors = {};
  const arrival = calendarDay(input.arrival);
  const departure = calendarDay(input.departure);
  const today = calendarDay(todayInVietnam(now))!;
  const room = availableRooms.find((candidate) => candidate.id === input.roomId);

  if (!input.arrival) errors.arrival = 'required';
  else if (arrival === null) errors.arrival = 'invalidDate';
  else if (arrival < today) errors.arrival = 'pastArrival';

  if (!input.departure) errors.departure = 'required';
  else if (departure === null) errors.departure = 'invalidDate';
  else if (arrival !== null && departure <= arrival) {
    errors.departure = 'departureAfterArrival';
  } else if (arrival !== null && departure - arrival > MAX_STAY_NIGHTS) {
    errors.departure = 'stayTooLong';
  }

  if (!input.roomId) errors.roomId = 'required';
  else if (
    !room ||
    !Number.isInteger(room.capacity) ||
    room.capacity < 1 ||
    !Number.isFinite(room.pricePerNight) ||
    room.pricePerNight < 0
  ) {
    errors.roomId = 'invalidRoom';
  }

  const rawGuests = String(input.guests).trim();
  const guests = Number(rawGuests);
  if (!rawGuests) errors.guests = 'required';
  else if (!/^\d+$/.test(rawGuests) || !Number.isSafeInteger(guests) || guests < 1) {
    errors.guests = 'invalidGuests';
  } else if (room && guests > room.capacity) {
    errors.guests = 'overCapacity';
  }

  if (Object.keys(errors).length > 0) return { valid: false, errors };

  const nights = departure! - arrival!;
  return {
    valid: true,
    booking: {
      roomId: room!.id,
      arrival: input.arrival,
      departure: input.departure,
      guests,
      nights,
      pricePerNight: room!.pricePerNight,
      estimatedTotal: room!.pricePerNight * nights,
    },
  };
}

export function formatBookingDate(value: string, locale: Locale): string {
  const day = calendarDay(value);
  if (day === null) return value;
  return new Intl.DateTimeFormat(locale === 'vi' ? 'vi-VN' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(day * DAY_MS));
}

export function formatBookingAmount(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === 'vi' ? 'vi-VN' : 'en-GB', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(value);
}

/** Opens the user's mail app with a draft; it never sends email from the site. */
export function createBookingEmailHref(
  email: string | undefined,
  subject: string,
  body: string,
): string | null {
  const recipient = email?.trim();
  if (!recipient || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(recipient)) return null;
  const encodedRecipient = encodeURIComponent(recipient).replace(/%40/gi, '@');
  return `mailto:${encodedRecipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** A request for the front desk to review, never a booking confirmation. */
export function createBookingRequest({
  booking,
  roomName,
  propertyName,
  locale,
}: {
  booking: BookingEstimate;
  roomName: string;
  propertyName: string;
  locale: Locale;
}): string {
  const arrival = formatBookingDate(booking.arrival, locale);
  const departure = formatBookingDate(booking.departure, locale);
  const total = formatBookingAmount(booking.estimatedTotal, locale);
  if (locale === 'vi') {
    return [
      `Xin chào ${propertyName}, tôi muốn hỏi tình trạng phòng:`,
      `Loại phòng: ${roomName} (1 phòng)`,
      `Nhận phòng: ${arrival}`,
      `Trả phòng: ${departure} (${booking.nights} đêm)`,
      `Số khách: ${booking.guests}`,
      `Tạm tính theo giá tham khảo trên website: ${total}.`,
      'Nhờ lễ tân xác nhận phòng trống, giá cuối cùng và các điều kiện đặt phòng. Cảm ơn!',
    ].join('\n');
  }
  return [
    `Hello ${propertyName}, I would like to ask about availability:`,
    `Room type: ${roomName} (1 room)`,
    `Arrival: ${arrival}`,
    `Departure: ${departure} (${booking.nights} nights)`,
    `Guests: ${booking.guests}`,
    `Estimate based on the reference website rate: ${total}.`,
    'Please confirm availability, the final price and booking terms. Thank you!',
  ].join('\n');
}

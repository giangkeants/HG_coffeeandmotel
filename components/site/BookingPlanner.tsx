'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { rooms, type RoomId } from '@/data/rooms';
import { messengerHref, site, telHref } from '@/data/site';
import type { Locale } from '@/lib/i18n/config';
import {
  addBookingDays,
  createBookingRequest,
  createBookingEmailHref,
  formatBookingAmount,
  formatBookingDate,
  todayInVietnam,
  validateBooking,
  type BookingError,
  type BookingErrors,
  type BookingEstimate,
  type BookingField,
  type BookingInput,
} from '@/lib/booking';

const copy = {
  vi: {
    eyebrow: 'Hỏi phòng trực tiếp',
    title: 'Chuẩn bị chuyến nghỉ của bạn.',
    intro: 'Chọn ngày và loại phòng để xem chi phí tham khảo, rồi gửi thông tin cho lễ tân.',
    arrival: 'Ngày nhận phòng',
    departure: 'Ngày trả phòng',
    room: 'Loại phòng',
    guests: 'Số khách',
    guestsHint: 'Tổng số người lưu trú, bao gồm trẻ em.',
    datesHint: 'Ngày được tính theo giờ Việt Nam. Tối đa 30 đêm cho mỗi yêu cầu trên website.',
    capacity: 'Tối đa',
    guestUnit: 'khách',
    prepare: 'Xem tạm tính & soạn yêu cầu',
    roomNames: {
      'standard-double': 'Phòng Standard',
      'deluxe-twin': 'Phòng Deluxe',
      'family-suite': 'Phòng Family',
    },
    noteTitle: 'Lễ tân sẽ xác nhận cùng bạn',
    note: 'Website chưa hiển thị phòng trống theo thời gian thực. Giá là giá tham khảo cho 1 phòng; phụ thu và mức giá theo ngày, nếu có, cần được lễ tân xác nhận.',
    noReservation: 'Thao tác này chưa gửi yêu cầu, giữ phòng hay thu tiền.',
    direct: 'Muốn trao đổi ngay?',
    call: 'Gọi lễ tân',
    resultTitle: 'Thông tin để hỏi phòng',
    stay: 'Thời gian lưu trú',
    roomCount: '1 phòng',
    nights: 'đêm',
    nightlyRate: 'Giá tham khảo mỗi đêm',
    total: 'Tổng tạm tính',
    request: 'Nội dung yêu cầu',
    next: 'Sao chép nội dung bên dưới, mở Messenger rồi dán vào cuộc trò chuyện và gửi cho lễ tân.',
    copy: 'Sao chép nội dung',
    copied: 'Đã sao chép. Hãy dán vào cuộc trò chuyện và gửi cho lễ tân.',
    copyFailed: 'Trình duyệt chưa cho phép sao chép tự động. Nội dung đã được chọn; hãy dùng chức năng sao chép của thiết bị.',
    messenger: 'Mở Messenger để dán',
    email: 'Soạn email',
    emailSubject: 'Hỏi phòng tại Hương Giang',
    finalNote: 'Yêu cầu chỉ được gửi khi bạn gửi tin nhắn hoặc email. Phòng và giá cuối cùng cần được lễ tân xác nhận.',
    errorSummary: 'Vui lòng kiểm tra các mục được đánh dấu bên dưới.',
    prepared: 'Đã tạo nội dung hỏi phòng. Chưa có tin nhắn hay email nào được gửi.',
    changed: 'Thông tin đã thay đổi. Hãy xem lại tạm tính và soạn yêu cầu mới.',
    selected: 'Đã chọn',
    noScript: 'Cần bật JavaScript để tính chi phí và soạn yêu cầu. Bạn có thể gọi lễ tân, nhắn Messenger hoặc soạn email để hỏi phòng trực tiếp.',
    directMessenger: 'Nhắn Messenger',
    errors: {
      required: 'Vui lòng điền mục này.',
      invalidDate: 'Vui lòng chọn ngày hợp lệ.',
      pastArrival: 'Ngày nhận phòng không được trước hôm nay theo giờ Việt Nam.',
      departureAfterArrival: 'Ngày trả phòng phải sau ngày nhận phòng.',
      stayTooLong: 'Vui lòng chọn tối đa 30 đêm. Với kỳ nghỉ dài hơn, hãy gọi lễ tân.',
      invalidGuests: 'Vui lòng nhập số khách là số nguyên lớn hơn 0.',
      overCapacity: 'Số khách vượt sức chứa của phòng. Hãy chọn phòng lớn hơn hoặc gọi lễ tân để hỏi nhiều phòng.',
      invalidRoom: 'Vui lòng chọn một loại phòng trong danh sách.',
    } satisfies Record<BookingError, string>,
  },
  en: {
    eyebrow: 'Ask the front desk',
    title: 'Plan your stay with us.',
    intro: 'Choose your dates and room for a reference estimate, then share your request with reception.',
    arrival: 'Arrival date',
    departure: 'Departure date',
    room: 'Room type',
    guests: 'Guests',
    guestsHint: 'Everyone staying in the room, including children.',
    datesHint: 'Dates use Vietnam time. This planner supports stays of up to 30 nights.',
    capacity: 'Up to',
    guestUnit: 'guests',
    prepare: 'Estimate & prepare request',
    roomNames: {
      'standard-double': 'Standard Room',
      'deluxe-twin': 'Deluxe Room',
      'family-suite': 'Family Room',
    },
    noteTitle: 'Reception will confirm the details',
    note: 'This website does not show live availability. Prices are reference rates for 1 room. Reception must confirm the final rate and any date-specific rates or supplements.',
    noReservation: 'Preparing a request does not send it, reserve a room or take a payment.',
    direct: 'Prefer to speak with us?',
    call: 'Call reception',
    resultTitle: 'Your room enquiry',
    stay: 'Stay dates',
    roomCount: '1 room',
    nights: 'nights',
    nightlyRate: 'Reference rate per night',
    total: 'Estimated total',
    request: 'Request text',
    next: 'Copy the text below, open Messenger, then paste it into the conversation and send it to reception.',
    copy: 'Copy request',
    copied: 'Copied. Paste the text into the conversation and send it to reception.',
    copyFailed: 'Your browser could not copy automatically. The text is selected; please use your device’s copy command.',
    messenger: 'Open Messenger to paste',
    email: 'Compose email',
    emailSubject: 'Room enquiry at Hương Giang',
    finalNote: 'The request is only sent when you send your message or email. Reception must confirm availability and the final price.',
    errorSummary: 'Please check the highlighted fields below.',
    prepared: 'Your enquiry text is ready. No message or email has been sent.',
    changed: 'Your details have changed. Prepare a new estimate and request.',
    selected: 'Selected',
    noScript: 'Enable JavaScript to calculate an estimate and prepare a request. You can also call reception, message us on Messenger or compose an email to ask about a room.',
    directMessenger: 'Message on Messenger',
    errors: {
      required: 'Please complete this field.',
      invalidDate: 'Please choose a valid date.',
      pastArrival: 'Arrival cannot be before today in Vietnam.',
      departureAfterArrival: 'Departure must be after arrival.',
      stayTooLong: 'Please choose up to 30 nights. Call reception for a longer stay.',
      invalidGuests: 'Enter a whole number of guests greater than 0.',
      overCapacity: 'This exceeds the room capacity. Choose a larger room or call reception to ask about multiple rooms.',
      invalidRoom: 'Please choose a room from the list.',
    } satisfies Record<BookingError, string>,
  },
} as const;

const subscribeToHydration = () => () => {};
const hydratedSnapshot = () => true;
const serverHydratedSnapshot = () => false;
const serverDateSnapshot = () => '';

function subscribeToVietnamDate(onStoreChange: () => void) {
  window.addEventListener('focus', onStoreChange);
  document.addEventListener('visibilitychange', onStoreChange);
  return () => {
    window.removeEventListener('focus', onStoreChange);
    document.removeEventListener('visibilitychange', onStoreChange);
  };
}

type Props = {
  locale: Locale;
  initialRoomId?: RoomId;
  roomLabels?: Partial<Record<RoomId, string>>;
};

export function BookingPlanner({ locale, initialRoomId, roomLabels }: Props) {
  const t = copy[locale];
  const validInitialRoom = rooms.find((room) => room.id === initialRoomId) ?? rooms[0];
  const [input, setInput] = useState<BookingInput>({
    arrival: '',
    departure: '',
    guests: '2',
    roomId: validInitialRoom.id,
  });
  const [errors, setErrors] = useState<BookingErrors>({});
  const [estimate, setEstimate] = useState<BookingEstimate | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [announcement, setAnnouncement] = useState<'idle' | 'prepared' | 'changed'>('idle');
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<RoomId | null>(null);
  // Stable server snapshots keep prerendered markup independent of the build date
  // and prevent native submission before the client can prepare the request.
  const today = useSyncExternalStore(subscribeToVietnamDate, todayInVietnam, serverDateSnapshot);
  const hydrated = useSyncExternalStore(subscribeToHydration, hydratedSnapshot, serverHydratedSnapshot);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<HTMLTextAreaElement>(null);

  const applyRoomSelection = useCallback((roomId: RoomId, announce = true) => {
    setInput((current) => ({ ...current, roomId }));
    setErrors((current) => ({ ...current, roomId: undefined, guests: undefined }));
    setEstimate(null);
    setCopyStatus('idle');
    setAnnouncement('idle');
    setSelectedAnnouncement(announce ? roomId : null);
  }, []);

  // Read only the room query in this island, keeping the rest of the page static.
  // Same-page room links preserve the dates and guest count already entered.
  useEffect(() => {
    const roomFromUrl = (url: URL) => {
      const values = url.searchParams.getAll('room');
      return values.length === 1 ? rooms.find((room) => room.id === values[0]) : undefined;
    };
    const roomQuery = (url: URL) => JSON.stringify(url.searchParams.getAll('room'));
    let previousRoomQuery = roomQuery(new URL(window.location.href));
    const syncFromUrl = (announce: boolean) => {
      const selected = roomFromUrl(new URL(window.location.href));
      const fallback = rooms.find((room) => room.id === initialRoomId) ?? rooms[0];
      applyRoomSelection(selected?.id ?? fallback.id, announce);
    };
    syncFromUrl(false);

    const onPopState = () => {
      const currentRoomQuery = roomQuery(new URL(window.location.href));
      // Back/forward through section anchors must not overwrite a room selected
      // inside the form. Only linked room-query changes restore room selection.
      if (currentRoomQuery === previousRoomQuery) return;
      previousRoomQuery = currentRoomQuery;
      syncFromUrl(true);
    };
    const onRoomLink = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element
        ? event.target.closest<HTMLAnchorElement>('a[data-track="room_select"]')
        : null;
      if (!anchor || (anchor.target && anchor.target !== '_self') || anchor.hasAttribute('download')) return;
      const destination = new URL(anchor.href, window.location.href);
      const current = new URL(window.location.href);
      if (destination.origin !== current.origin || destination.pathname !== current.pathname || destination.hash !== '#booking') return;
      const selected = roomFromUrl(destination);
      if (!selected) return;
      applyRoomSelection(selected.id);
      previousRoomQuery = roomQuery(destination);
      if (destination.href !== current.href) {
        window.history.pushState(window.history.state, '', destination.href);
        window.dispatchEvent(new Event('hg:locationchange'));
      }
      // The anchor's default action now targets this document's fragment, so the
      // browser retains native hash scrolling without reloading the form.
    };
    window.addEventListener('popstate', onPopState);
    document.addEventListener('click', onRoomLink);
    return () => {
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('click', onRoomLink);
    };
  }, [initialRoomId, applyRoomSelection]);

  const roomName = (id: RoomId) => roomLabels?.[id] ?? t.roomNames[id];
  const selectedRoom = rooms.find((room) => room.id === input.roomId);
  const exceedsCapacity = Boolean(selectedRoom && Number(input.guests) > selectedRoom.capacity);
  const fieldErrors: BookingErrors = {
    ...errors,
    guests: exceedsCapacity ? 'overCapacity' : errors.guests,
  };
  const request = estimate
    ? createBookingRequest({
        booking: estimate,
        roomName: roomName(estimate.roomId),
        propertyName: site.name,
        locale,
      })
    : '';
  const errorFor = (field: BookingField) => {
    const code = fieldErrors[field];
    return code ? t.errors[code] : null;
  };

  function updateField(field: BookingField, value: string) {
    setInput((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({
      ...current,
      [field]: undefined,
      ...(field === 'roomId' ? { guests: undefined } : {}),
      ...(field === 'arrival' ? { departure: undefined } : {}),
    }));
    setAnnouncement(estimate ? 'changed' : 'idle');
    setSelectedAnnouncement(null);
    setEstimate(null);
    setCopyStatus('idle');
  }

  function prepareRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateBooking(input, rooms);
    setCopyStatus('idle');
    setSelectedAnnouncement(null);
    if (!result.valid) {
      setAnnouncement('idle');
      setErrors(result.errors);
      setEstimate(null);
      const fieldOrder: BookingField[] = ['arrival', 'departure', 'roomId', 'guests'];
      const field = fieldOrder.find((name) => result.errors[name]);
      if (field) {
        // Wait until field errors and aria-describedby have reached the DOM.
        window.requestAnimationFrame(() => {
          const element = formRef.current?.elements.namedItem(field);
          if (element instanceof HTMLElement) element.focus();
        });
      }
      return;
    }
    setErrors({});
    setEstimate(result.booking);
    setAnnouncement('prepared');
    // Move keyboard and screen-reader focus to the newly prepared request.
    window.requestAnimationFrame(() => resultRef.current?.focus());
  }

  async function copyRequest() {
    setCopyStatus('idle');
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(request);
      setCopyStatus('copied');
    } catch {
      requestRef.current?.focus();
      requestRef.current?.select();
      setCopyStatus('failed');
    }
  }

  const emailHref = createBookingEmailHref(site.email, t.emailSubject, request);
  const directEmailHref = createBookingEmailHref(site.email, t.emailSubject, '');
  const hasErrors = Object.values(fieldErrors).some(Boolean);
  const departureMin = input.arrival ? addBookingDays(input.arrival, 1) || today : today;

  return (
    <section id="booking" className="booking-panel" aria-labelledby="booking-planner-title">
      <div>
        <p className="eyebrow">{t.eyebrow}</p>
        <h3 id="booking-planner-title">{t.title}</h3>
        <p className="muted">{t.intro}</p>
      </div>

      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {selectedAnnouncement
          ? `${t.selected} ${roomName(selectedAnnouncement)}. ${exceedsCapacity ? t.errors.overCapacity : ''}`
          : announcement === 'prepared' ? t.prepared : announcement === 'changed' ? t.changed : ''}
      </p>

      <form ref={formRef} className="booking-form" onSubmit={prepareRequest} noValidate>
        {hasErrors && <p className="form-error" role="alert">{t.errorSummary}</p>}
        <div className="field-grid">
          <div className="field">
            <label htmlFor="booking-arrival">{t.arrival}</label>
            <input
              id="booking-arrival"
              name="arrival"
              type="date"
              value={input.arrival}
              min={today || undefined}
              required
              aria-invalid={Boolean(errors.arrival)}
              aria-describedby={`booking-dates-hint${errors.arrival ? ' booking-arrival-error' : ''}`}
              onChange={(event) => updateField('arrival', event.target.value)}
            />
            {errors.arrival && <p id="booking-arrival-error" className="form-error">{errorFor('arrival')}</p>}
          </div>
          <div className="field">
            <label htmlFor="booking-departure">{t.departure}</label>
            <input
              id="booking-departure"
              name="departure"
              type="date"
              value={input.departure}
              min={departureMin || undefined}
              max={input.arrival ? addBookingDays(input.arrival, 30) || undefined : undefined}
              required
              aria-invalid={Boolean(errors.departure)}
              aria-describedby={`booking-dates-hint${errors.departure ? ' booking-departure-error' : ''}`}
              onChange={(event) => updateField('departure', event.target.value)}
            />
            {errors.departure && <p id="booking-departure-error" className="form-error">{errorFor('departure')}</p>}
          </div>
          <div className="field">
            <label htmlFor="booking-room">{t.room}</label>
            <select
              id="booking-room"
              name="roomId"
              value={input.roomId}
              required
              aria-invalid={Boolean(errors.roomId)}
              aria-describedby={`booking-room-capacity${errors.roomId ? ' booking-room-error' : ''}`}
              onChange={(event) => {
                const selected = rooms.find((room) => room.id === event.target.value);
                if (selected) {
                  applyRoomSelection(selected.id);
                  window.dispatchEvent(new CustomEvent('hg:interaction', {
                    detail: { name: 'booking_room_change', locale },
                  }));
                }
              }}
            >
              {rooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {roomName(room.id)} · {formatBookingAmount(room.pricePerNight, locale)}
                </option>
              ))}
            </select>
            <p id="booking-room-capacity" className="muted">
              {selectedRoom ? `${t.capacity} ${selectedRoom.capacity} ${t.guestUnit} · ${t.roomCount}` : ''}
            </p>
            {errors.roomId && <p id="booking-room-error" className="form-error">{errorFor('roomId')}</p>}
          </div>
          <div className="field">
            <label htmlFor="booking-guests">{t.guests}</label>
            <input
              id="booking-guests"
              name="guests"
              type="number"
              inputMode="numeric"
              min="1"
              step="1"
              value={input.guests}
              required
              aria-invalid={Boolean(fieldErrors.guests)}
              aria-describedby={`booking-guests-hint${fieldErrors.guests ? ' booking-guests-error' : ''}`}
              onChange={(event) => updateField('guests', event.target.value)}
            />
            <p id="booking-guests-hint" className="muted">{t.guestsHint}</p>
            {fieldErrors.guests && <p id="booking-guests-error" className="form-error">{errorFor('guests')}</p>}
          </div>
        </div>
        <p id="booking-dates-hint" className="muted">{t.datesHint}</p>
        <button type="submit" className="button button-primary" data-track="booking_prepare" disabled={!hydrated}>{t.prepare}</button>
        <p className="muted">{t.noReservation}</p>
      </form>

      <noscript>
        <div className="notice">
          <p>{t.noScript}</p>
          <div className="inline-actions">
            <a className="button button-secondary" href={telHref}>{t.call} · {site.phoneDisplay}</a>
            {messengerHref && <a className="button button-secondary" href={messengerHref} target="_blank" rel="noopener noreferrer">{t.directMessenger}</a>}
            {directEmailHref && <a className="button button-secondary" href={directEmailHref}>{t.email}</a>}
          </div>
        </div>
      </noscript>

      <aside className="booking-summary" aria-labelledby="booking-note-title">
        <h3 id="booking-note-title">{t.noteTitle}</h3>
        <p>{t.note}</p>
        <p className="muted">{t.direct}</p>
        <a className="button button-secondary" href={telHref} data-track="booking_call">{t.call} · {site.phoneDisplay}</a>
      </aside>

      {estimate && (
        <div ref={resultRef} className="booking-result" role="region" tabIndex={-1} aria-labelledby="booking-result-title">
          <h3 id="booking-result-title">{t.resultTitle}</h3>
          <dl className="booking-breakdown">
            <div><dt>{t.room}</dt><dd>{roomName(estimate.roomId)} · {t.roomCount}</dd></div>
            <div>
              <dt>{t.stay}</dt>
              <dd>{formatBookingDate(estimate.arrival, locale)} → {formatBookingDate(estimate.departure, locale)} · {estimate.nights} {t.nights}</dd>
            </div>
            <div><dt>{t.guests}</dt><dd>{estimate.guests}</dd></div>
            <div><dt>{t.nightlyRate}</dt><dd>{formatBookingAmount(estimate.pricePerNight, locale)}</dd></div>
            <div><dt>{t.total}</dt><dd><strong>{formatBookingAmount(estimate.estimatedTotal, locale)}</strong></dd></div>
          </dl>
          <p>{t.next}</p>
          <div className="field">
            <label htmlFor="booking-request">{t.request}</label>
            <textarea
              ref={requestRef}
              id="booking-request"
              className="booking-preview"
              readOnly
              value={request}
              rows={8}
              aria-describedby="booking-final-note"
            />
          </div>
          <div className="inline-actions">
            <button type="button" className="button button-primary" onClick={copyRequest} data-track="booking_copy">{t.copy}</button>
            {messengerHref && (
              <a className="button button-secondary" href={messengerHref} target="_blank" rel="noopener noreferrer" data-track="booking_messenger">{t.messenger}</a>
            )}
            {emailHref && (
              <a
                className="button button-secondary"
                href={emailHref}
                data-track="booking_email"
              >
                {t.email}
              </a>
            )}
          </div>
          <p role="status" aria-live="polite" aria-atomic="true">
            {copyStatus === 'copied' ? t.copied : copyStatus === 'failed' ? t.copyFailed : ''}
          </p>
          <p id="booking-final-note" className="notice">{t.finalNote}</p>
        </div>
      )}
    </section>
  );
}

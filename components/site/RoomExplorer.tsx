'use client';

import { useId, useRef, useState, useSyncExternalStore, type MouseEvent, type ReactNode } from 'react';
import { XIcon } from '@/components/icons';
import { rooms, formatPrice } from '@/data/rooms';
import { roomCopy } from '@/lib/content';
import type { Locale } from '@/lib/i18n/config';

type Party = 'all' | '2' | '3' | '4';
const subscribeToHydration = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export function RoomExplorer({ locale, children }: { locale: Locale; children: ReactNode }) {
  const vi = locale === 'vi';
  const [party, setParty] = useState<Party>('all');
  const hydrated = useSyncExternalStore(subscribeToHydration, clientSnapshot, serverSnapshot);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeTarget = useRef<'dismiss' | 'navigate' | 'booking'>('dismiss');
  const headingId = useId();
  const noteId = useId();
  const labels: Record<Party, string> = {
    all: vi ? 'Tất cả' : 'All rooms',
    '2': vi ? '1–2 khách' : '1–2 guests',
    '3': vi ? '3 khách' : '3 guests',
    '4': vi ? '4 khách' : '4 guests',
  };
  const bestFit = party === 'all' ? undefined : rooms
    .filter((room) => room.capacity >= Number(party))
    .sort((left, right) => left.capacity - right.capacity || left.pricePerNight - right.pricePerNight)[0];
  const close = () => {
    closeTarget.current = 'dismiss';
    dialog.current?.close();
  };
  const closeForNavigation = (event: MouseEvent<HTMLAnchorElement>, booking = false) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    closeTarget.current = booking ? 'booking' : 'navigate';
    dialog.current?.close();
  };
  const rows = [
    { label: vi ? 'Giá tham khảo / đêm' : 'Indicative rate / night', value: (room: typeof rooms[number]) => formatPrice(room.pricePerNight, locale) },
    { label: vi ? 'Diện tích' : 'Area', value: (room: typeof rooms[number]) => room.size },
    { label: vi ? 'Sức chứa tham khảo' : 'Indicative capacity', value: (room: typeof rooms[number]) => `${room.capacity} ${vi ? 'khách' : 'guests'}` },
    { label: vi ? 'Số giường' : 'Beds', value: (room: typeof rooms[number]) => room.bedCount },
    { label: vi ? 'Bố trí' : 'Arrangement', value: (room: typeof rooms[number]) => roomCopy[locale][room.id].type },
  ];

  return (
    <div className="room-explorer" data-party={party}>
      <div className="room-explorer-tools">
        <div className="room-party-picker">
          <p className="room-party-label">{vi ? 'Bạn đi mấy người?' : 'How many are travelling?'}</p>
          <div className="room-party-options" role="group" aria-label={vi ? 'Số khách cần lưu trú' : 'Guests staying'}>
            {(['all', '2', '3', '4'] as Party[]).map((value) => (
              <button key={value} type="button" className="room-party-option" aria-pressed={party === value} disabled={!hydrated}
                onClick={() => setParty(value)} data-track="room_party_change">{labels[value]}</button>
            ))}
          </div>
        </div>
        <button ref={trigger} type="button" className="button button-secondary room-compare-trigger"
          aria-haspopup="dialog" disabled={!hydrated} onClick={() => { closeTarget.current = 'dismiss'; dialog.current?.showModal(); }} data-track="room_compare_open">
          {vi ? 'So sánh các phòng' : 'Compare rooms'}
        </button>
        <div className="room-finder-summary" role="status" aria-live="polite" aria-atomic="true">
          <p>{bestFit ? (vi ? <><strong>{roomCopy[locale][bestFit.id].name}</strong> là lựa chọn có sức chứa vừa đủ cho {labels[party].toLowerCase()} trong danh sách.</>
            : <><strong>{roomCopy[locale][bestFit.id].name}</strong> is the smallest listed option for {labels[party].toLowerCase()}.</>)
            : (vi ? 'Đối chiếu các loại phòng theo diện tích, sức chứa và giá tham khảo.' : 'Compare the room types by area, capacity and indicative rate.')}</p>
          <p className="muted">{vi ? 'Sức chứa, bố trí và giá cuối cùng cần được lễ tân xác nhận.' : 'Reception will confirm capacity, room arrangements and the final rate.'}</p>
        </div>
      </div>
      {children}
      <dialog ref={dialog} className="room-comparison" aria-labelledby={headingId} aria-describedby={noteId}
        onClose={() => {
          if (closeTarget.current === 'booking') document.getElementById('booking-arrival')?.focus({ preventScroll: true });
          else if (closeTarget.current === 'dismiss') trigger.current?.focus({ preventScroll: true });
          closeTarget.current = 'dismiss';
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const box = event.currentTarget.getBoundingClientRect();
          if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) close();
        }}>
        <div className="room-comparison-body">
          <div className="room-comparison-heading">
            <h2 id={headingId}>{vi ? 'Chọn phòng hợp với chuyến đi' : 'Find the room for your trip'}</h2>
            <button type="button" autoFocus className="icon-button room-comparison-close" onClick={close} aria-label={vi ? 'Đóng bảng so sánh' : 'Close room comparison'}><XIcon /></button>
          </div>
          <p id={noteId} className="muted room-comparison-note">{vi ? 'Thông tin dưới đây dùng để tham khảo. Hãy xác nhận lại với lễ tân cho ngày lưu trú của bạn.' : 'These details are indicative. Please confirm them with reception for your dates.'}</p>
          <p className="room-comparison-hint">{vi ? `Kéo ngang bảng để xem cả ${rooms.length} loại phòng.` : `Scroll across the table to see all ${rooms.length} room types.`}</p>
          <div className="room-comparison-scroll" role="region" aria-label={vi ? 'Bảng so sánh phòng' : 'Room comparison table'} tabIndex={0}>
            <table className="room-comparison-table">
              <thead><tr><th scope="col">{vi ? 'Thông tin' : 'Details'}</th>{rooms.map((room) => <th scope="col" key={room.id}>{roomCopy[locale][room.id].name}</th>)}</tr></thead>
              <tbody>
                {rows.map((row) => <tr key={row.label}><th scope="row">{row.label}</th>{rooms.map((room) => <td key={room.id}>{row.value(room)}</td>)}</tr>)}
                <tr><th scope="row">{vi ? 'Khám phá thêm' : 'Explore further'}</th>{rooms.map((room) => <td key={room.id}><a className="text-link" href={`/${locale}/rooms/${room.id}`} onClick={(event) => closeForNavigation(event)} aria-label={`${vi ? 'Chi tiết phòng' : 'Room details'} ${roomCopy[locale][room.id].name}`}>{vi ? 'Chi tiết phòng' : 'Room details'}</a></td>)}</tr>
                <tr><th scope="row">{vi ? 'Lên kế hoạch' : 'Plan your stay'}</th>{rooms.map((room) => <td key={room.id}><a className="button button-primary" href={`/${locale}?room=${room.id}#booking`} onClick={(event) => closeForNavigation(event, true)} data-track="room_select" aria-label={`${vi ? 'Chọn phòng' : 'Choose'} ${roomCopy[locale][room.id].name}`}>{vi ? 'Chọn phòng' : 'Choose room'}</a></td>)}</tr>
              </tbody>
            </table>
          </div>
        </div>
      </dialog>
    </div>
  );
}

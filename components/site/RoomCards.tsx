import Image from 'next/image';
import Link from 'next/link';
import { BedIcon, CheckIcon } from '@/components/icons';
import { rooms, formatPrice, type RoomId } from '@/data/rooms';
import { roomCopy, amenities, copy } from '@/lib/content';
import type { Locale } from '@/lib/i18n/config';

export function RoomCards({ locale, exclude }: { locale: Locale; exclude?: RoomId }) {
  const c = copy[locale];
  const vi = locale === 'vi';
  return (
    <div className={`room-grid${exclude ? ' room-grid-related' : ''}`} data-reveal="">
      {rooms.filter(room => room.id !== exclude).map((room) => {
        const text = roomCopy[locale][room.id];
        return (
          <article className="room-card" key={room.id} data-room-id={room.id} data-capacity={room.capacity}>
            <div className="room-card-surface">
              <Link href={`/${locale}/rooms/${room.id}`} className="room-photo" aria-label={`${c.details}: ${text.name}`} data-track="room_details">
                <Image src={room.image} alt={room.imageIllustrative ? c.illustrative : `${text.name} · ${text.type}`} fill sizes={exclude ? '(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) calc(45vw - 1.8rem), (min-width: 1440px) 626px, 44vw' : '(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) calc(45vw - 1.8rem), (min-width: 1440px) 408px, 30vw'} className="photo-cover" />
                {room.imageIllustrative && <span className="photo-note">{c.illustrative}</span>}
                <span className="room-photo-label"><BedIcon />{text.type}</span>
              </Link>
              <div className="room-card-content">
                <p className="room-occasion">{text.occasion}</p>
                <div className="room-title-row"><h3><Link href={`/${locale}/rooms/${room.id}`}>{text.name}</Link></h3></div>
                <dl className="room-facts" aria-label={vi ? 'Thông tin phòng tham khảo' : 'Indicative room details'}>
                  <div><dt>{vi ? 'Diện tích' : 'Area'}</dt><dd>{room.size}</dd></div>
                  <div><dt>{vi ? 'Sức chứa' : 'Capacity'}</dt><dd>{room.capacity} {c.guests}</dd></div>
                  <div><dt>{vi ? 'Số giường' : 'Beds'}</dt><dd>{room.bedCount}</dd></div>
                </dl>
                <p className="room-description">{text.description}</p>
                <ul className="amenity-list" aria-label={vi ? 'Tiện nghi tham khảo' : 'Indicative amenities'}>{room.amenityIds.map(id => <li key={id}><CheckIcon />{amenities[locale][id]}</li>)}</ul>
                <div className="room-price"><span>{c.from}</span><p>{formatPrice(room.pricePerNight, locale)} <small>{c.night}</small></p></div>
                <div className="room-actions"><a className="button button-primary" href={`/${locale}?room=${room.id}#booking`} data-track="room_select">{c.choose}</a><Link className="text-link" href={`/${locale}/rooms/${room.id}`}>{c.details}</Link></div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

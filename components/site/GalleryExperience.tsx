'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ArrowLeftIcon, ArrowRightIcon, XIcon } from '@/components/icons';
import { gallery, type GalleryItem } from '@/data/gallery';
import type { Locale } from '@/lib/i18n/config';

type Category = 'all' | GalleryItem['category'];
type AccessibleItem = GalleryItem & { alt?: Partial<Record<Locale, string>> };

function ViewerImage({ item, alt, locale }: { item: GalleryItem; alt: string; locale: Locale }) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  return (
    <div className="lightbox-image" aria-busy={status === 'loading'}>
      {status !== 'error' && <Image src={item.src} alt={alt} fill sizes="(min-width: 1100px) 1000px, 92vw"
        className="lightbox-photo" loading="eager" onLoad={() => setStatus('ready')} onError={() => setStatus('error')} />}
      {status !== 'ready' && <p className="lightbox-status" role="status">{status === 'error'
        ? (locale === 'vi' ? 'Chưa tải được ảnh. Hãy chọn ảnh khác hoặc thử lại.' : 'This photo could not load. Choose another photo or try again.')
        : (locale === 'vi' ? 'Đang tải ảnh…' : 'Loading photo…')}</p>}
      {status === 'error' && <button className="button button-secondary lightbox-retry" type="button" onClick={() => setStatus('loading')}>{locale === 'vi' ? 'Thử lại' : 'Try again'}</button>}
    </div>
  );
}

export function GalleryExperience({ locale }: { locale: Locale }) {
  const vi = locale === 'vi';
  const [category, setCategory] = useState<Category>('all');
  const [selected, setSelected] = useState<string | null>(null);
  const [failedThumbnails, setFailedThumbnails] = useState<Record<string, boolean>>({});
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const titleId = useId();
  const visible = category === 'all' ? gallery : gallery.filter((item) => item.category === category);
  const index = visible.findIndex((item) => item.id === selected);
  const item = visible[index];
  const labels: Record<Category, string> = {
    all: vi ? 'Tất cả' : 'All photos', cafe: vi ? 'Cà phê' : 'Café',
    room: vi ? 'Phòng nghỉ' : 'Rooms', exterior: vi ? 'Không gian' : 'Surroundings',
  };
  const altFor = (photo: AccessibleItem) => photo.alt?.[locale] ?? (vi ? 'Một góc Hương Giang' : 'A corner of Huong Giang');

  useEffect(() => {
    if (selected === null) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = original; };
  }, [selected]);

  const move = (direction: number) => {
    if (!visible.length) return;
    setSelected(visible[(index + direction + visible.length) % visible.length].id);
  };

  const handleKeys = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
  };

  return (
    <>
      <div className="gallery-filters" role="group" aria-label={vi ? 'Lọc hình ảnh' : 'Filter photos'}>
        {(Object.keys(labels) as Category[]).map((key) => (
          <button key={key} type="button" className="filter-button" aria-pressed={category === key}
            onClick={() => setCategory(key)} data-track="gallery_filter">
            {labels[key]} <span className="filter-count">({key === 'all' ? gallery.length : gallery.filter((photo) => photo.category === key).length})</span>
          </button>
        ))}
      </div>
      <p className="gallery-count muted" role="status">{vi ? `${visible.length} hình ảnh` : `${visible.length} photos`}</p>
      <div className="gallery-grid">
        {visible.map((photo, photoIndex) => (
          <button key={photo.id} type="button" className="gallery-tile" aria-label={`${vi ? 'Mở ảnh' : 'Open photo'}: ${altFor(photo)}`}
            data-track="gallery_open" onClick={(event) => {
              opener.current = event.currentTarget;
              setSelected(photo.id);
              dialog.current?.showModal();
            }}>
            {!failedThumbnails[photo.id] ? <Image src={photo.src} alt={altFor(photo)} fill
              sizes={photoIndex === 0 || photoIndex === 4 ? '(min-width: 1440px) 848px, (min-width: 768px) 62vw, 92vw' : '(min-width: 1440px) 416px, (min-width: 768px) 31vw, 44vw'} loading="lazy"
              onError={() => setFailedThumbnails((state) => ({ ...state, [photo.id]: true }))} />
              : <span className="image-unavailable">{vi ? 'Ảnh chưa tải được' : 'Photo unavailable'}</span>}
            <span className="gallery-caption">{altFor(photo)}</span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="gallery-dialog" aria-labelledby={titleId} onKeyDown={handleKeys}
        onClose={() => { setSelected(null); opener.current?.focus({ preventScroll: true }); }}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        {item && <div className="lightbox-shell">
          <button type="button" className="icon-button lightbox-close" autoFocus aria-label={vi ? 'Đóng hình ảnh' : 'Close photo'} onClick={() => dialog.current?.close()}><XIcon /></button>
          <div className="lightbox-swipe" onPointerDown={(event) => {
            if (event.pointerType === 'mouse') return;
            pointerStart.current = { x: event.clientX, y: event.clientY };
            event.currentTarget.setPointerCapture(event.pointerId);
          }} onPointerUp={handlePointerUp} onPointerCancel={() => { pointerStart.current = null; }} style={{ touchAction: 'pan-y pinch-zoom' }}>
            <ViewerImage key={item.id} item={item} alt={altFor(item)} locale={locale} />
          </div>
          <div className="lightbox-controls">
            <button type="button" className="icon-button" aria-label={vi ? 'Ảnh trước' : 'Previous photo'} onClick={() => move(-1)}><ArrowLeftIcon /></button>
            <div className="lightbox-caption" aria-live="polite" aria-atomic="true">
              <p id={titleId}>{altFor(item)}</p><p className="muted">{index + 1} / {visible.length}</p>
            </div>
            <button type="button" className="icon-button" aria-label={vi ? 'Ảnh tiếp theo' : 'Next photo'} onClick={() => move(1)}><ArrowRightIcon /></button>
          </div>
        </div>}
      </dialog>
    </>
  );
}

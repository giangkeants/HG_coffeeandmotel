'use client';

import { useState } from 'react';
import { MapPinIcon } from '@/components/icons';
import { site } from '@/data/site';
import type { Locale } from '@/lib/i18n/config';

export function MapPreview({ locale }: { locale: Locale }) {
  const [loaded, setLoaded] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const vi = locale === 'vi';
  const mapSource = `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&hl=${locale}&z=17&output=embed`;

  return (
    <div className={`map-preview${loaded ? ' map-loaded' : ''}`}>
      {loaded ? (
        <>
          <iframe title={vi ? 'Bản đồ vị trí Hương Giang Coffee and Motel' : 'Map of Hương Giang Coffee and Motel'}
            src={mapSource} width="100%" height="420" referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen onLoad={() => setReady(true)} onError={() => { setFailed(true); setReady(false); }} />
          <p className="map-status muted" role="status">{failed
            ? (vi ? 'Chưa tải được bản đồ. Bạn có thể mở chỉ đường bên dưới.' : 'The map could not load. You can open directions below.')
            : !ready ? (vi ? 'Đang tải bản đồ…' : 'Loading map…') : (vi ? 'Bản đồ tương tác từ Google Maps.' : 'Interactive map from Google Maps.')}</p>
        </>
      ) : (
        <div className="map-placeholder">
          <MapPinIcon className="map-pin" />
          <p className="eyebrow">{vi ? 'Hẹn gặp tại Núi Sập' : 'Meet us in Núi Sập'}</p>
          <p>{vi ? 'Đường tỉnh 943 · Núi Sập · An Giang' : 'Provincial Road 943 · Núi Sập · An Giang'}</p>
          <p className="muted">{vi ? 'Bản đồ chỉ kết nối với Google khi bạn chọn xem.' : 'The map connects to Google only when you choose to load it.'}</p>
        </div>
      )}
      <div className="map-controls">
        {!loaded && <button type="button" className="button button-secondary" onClick={() => setLoaded(true)} data-track="map_load">{vi ? 'Xem bản đồ' : 'Load map'}</button>}
        <a className="button button-primary" href={site.mapsUrl} target="_blank" rel="noopener noreferrer" data-track="map_directions">{vi ? 'Mở chỉ đường' : 'Get directions'}</a>
      </div>
    </div>
  );
}

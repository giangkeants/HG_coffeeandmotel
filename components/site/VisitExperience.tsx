'use client';

import Image from 'next/image';
import { useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react';
import { BedIcon, ChatIcon, ClockIcon, CoffeeIcon, MapPinIcon } from '@/components/icons';
import { site, telHref } from '@/data/site';
import type { Locale } from '@/lib/i18n/config';

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;
const stepIcons = { coffee: CoffeeIcon, bed: BedIcon, clock: ClockIcon, map: MapPinIcon, chat: ChatIcon };
const panels = [
  { id: 'coffee', image: '/images/cafe/cafe_view.jpg', href: '#cafe', secondaryHref: telHref, Icon: CoffeeIcon },
  { id: 'stay', image: '/images/rooms/2people.jpg', href: '#booking', secondaryHref: '#rooms', Icon: BedIcon },
  { id: 'together', image: '/images/rooms/8people.jpg', href: '#rooms', secondaryHref: telHref, Icon: ChatIcon },
] as const;

const copy = {
  vi: {
    eyebrow: 'Ghé theo cách của bạn',
    title: 'Một điểm dừng.\nNhiều cách tận hưởng.',
    intro: 'Một ly cà phê, một đêm nghỉ hay một chuyến đi cùng nhau — chọn điều bạn đang nghĩ đến để bắt đầu.',
    tablist: 'Chọn cách bạn muốn ghé Hương Giang',
    choices: [
      {
        tab: 'Ghé cà phê', motto: 'Một khoảng nghỉ, vừa đủ.',
        title: 'Dừng chân cho một ly cà phê.',
        body: 'Một góc ngồi ở Núi Sập cho cuộc hẹn nhỏ hoặc khoảng dừng giữa hành trình.',
        alt: 'Góc nhìn từ quán cà phê Hương Giang', primary: 'Khám phá quán cà phê', secondary: 'Gọi hỏi trước',
        steps: [
          { icon: 'clock', title: 'Chọn giờ ghé', body: `Quán mở ${site.hours.cafe} hằng ngày; vui lòng hỏi trước vào dịp lễ.` },
          { icon: 'coffee', title: 'Hỏi món hôm nay', body: 'Hỏi quán về món và giá đang phục vụ.' },
          { icon: 'map', title: 'Lưu đường đi', body: 'Lưu vị trí trên Đường tỉnh 943, Núi Sập.' },
        ],
      },
      {
        tab: 'Nghỉ qua đêm', motto: 'Một chỗ nghỉ cho hành trình của bạn.',
        title: 'Chọn một căn phòng, chuẩn bị một kỳ nghỉ.',
        body: 'Tìm một chỗ nghỉ vừa với chuyến đi, rồi để lễ tân cùng bạn xác nhận các chi tiết.',
        alt: 'Không gian phòng nghỉ tại Hương Giang', primary: 'Lên kế hoạch lưu trú', secondary: 'Xem phòng và giá',
        steps: [
          { icon: 'bed', title: 'Tìm phòng phù hợp', body: 'Xem sức chứa và tiện nghi tham khảo của từng phòng.' },
          { icon: 'clock', title: 'Chọn ngày lưu trú', body: 'Chọn ngày đến, ngày đi và tổng số khách.' },
          { icon: 'chat', title: 'Xác nhận với lễ tân', body: 'Lễ tân xác nhận phòng trống, giá và điều kiện đặt.' },
        ],
      },
      {
        tab: 'Đi cùng nhau', motto: 'Cùng nhau đi, cùng nhau chuẩn bị.',
        title: 'Thêm người, vẫn gọn một kế hoạch.',
        body: 'Để cả nhóm cùng thoải mái, bắt đầu từ số người, nhu cầu giường và một cuộc trò chuyện.',
        alt: 'Một phòng nghỉ cho nhóm tại Hương Giang', primary: 'Xem lựa chọn phòng', secondary: 'Trao đổi cùng lễ tân',
        steps: [
          { icon: 'chat', title: 'Chốt số người', body: 'Cho lễ tân biết số người lớn, trẻ em và nhu cầu giường.' },
          { icon: 'bed', title: 'Trao đổi cách xếp phòng', body: 'Trao đổi sức chứa và cách bố trí phòng thực tế.' },
          { icon: 'clock', title: 'Thống nhất ngày đến', body: 'Hỏi giá và điều kiện cho ngày đi của cả nhóm.' },
        ],
      },
    ],
  },
  en: {
    eyebrow: 'Make the visit your own',
    title: 'One little stop.\nMore ways to enjoy it.',
    intro: 'A cup of coffee, a night away or a trip together — start with the visit you have in mind.',
    tablist: 'Choose how you would like to visit Huong Giang',
    choices: [
      {
        tab: 'Stop for coffee', motto: 'A little pause, well spent.',
        title: 'Make time for a cup of coffee.',
        body: 'A little corner of Nui Sap for good company or a pause along the way.',
        alt: 'A view from Huong Giang cafe', primary: 'Explore the cafe', secondary: 'Call before visiting',
        steps: [
          { icon: 'clock', title: 'Pick a time', body: `Open daily ${site.hours.cafe}; check ahead for holiday hours.` },
          { icon: 'coffee', title: 'Ask about today’s menu', body: 'Ask the cafe about the current drinks and prices.' },
          { icon: 'map', title: 'Save the directions', body: 'Find us on Provincial Road 943 in Nui Sap.' },
        ],
      },
      {
        tab: 'Stay overnight', motto: 'A place to pause along the way.',
        title: 'Find your room and plan your stay.',
        body: 'Find a place to rest that fits your trip, then confirm the details with reception.',
        alt: 'A guest room at Huong Giang', primary: 'Plan your stay', secondary: 'Explore rooms and rates',
        steps: [
          { icon: 'bed', title: 'Choose a room', body: 'Explore each room’s indicative capacity and amenities.' },
          { icon: 'clock', title: 'Choose your dates', body: 'Choose arrival, departure and the number of guests.' },
          { icon: 'chat', title: 'Confirm with reception', body: 'Reception confirms availability, price and booking terms.' },
        ],
      },
      {
        tab: 'Come together', motto: 'Good company starts with a shared plan.',
        title: 'One plan for everyone coming along.',
        body: 'Make room for everyone by starting with guest numbers, bed preferences and a conversation.',
        alt: 'A room for a group at Huong Giang', primary: 'Explore room options', secondary: 'Speak with reception',
        steps: [
          { icon: 'chat', title: 'Count everyone in', body: 'Share adult and child numbers, plus your bed preferences.' },
          { icon: 'bed', title: 'Discuss the room arrangement', body: 'Ask about capacity and the actual room layout.' },
          { icon: 'clock', title: 'Agree on your dates', body: 'Confirm rates and terms for your group’s travel dates.' },
        ],
      },
    ],
  },
} as const;

export function VisitExperience({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const id = useId();
  const [selected, setSelected] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const hydrated = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);

  function handleKeys(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case 'ArrowRight': next = (index + 1) % panels.length; break;
      case 'ArrowLeft': next = (index - 1 + panels.length) % panels.length; break;
      case 'Home': next = 0; break;
      case 'End': next = panels.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="experience" className="visit-section page-width" aria-labelledby={`${id}-heading`}>
      <div className="section-heading visit-heading">
        <div><p className="eyebrow">{t.eyebrow}</p><h2 id={`${id}-heading`}>{t.title}</h2></div>
        <p>{t.intro}</p>
      </div>
      <div className="visit-tabs" role="tablist" aria-label={t.tablist}>
        {panels.map((panel, index) => (
          <button
            key={panel.id}
            ref={(element) => { tabs.current[index] = element; }}
            type="button"
            id={`${id}-tab-${panel.id}`}
            className="visit-tab"
            role="tab"
            aria-controls={`${id}-panel-${panel.id}`}
            aria-selected={selected === index}
            tabIndex={selected === index ? 0 : -1}
            disabled={!hydrated}
            onClick={() => setSelected(index)}
            onFocus={() => setSelected(index)}
            onKeyDown={(event) => handleKeys(event, index)}
            data-track="visit_tab"
          >
            <panel.Icon /><span>{t.choices[index].tab}</span>
          </button>
        ))}
      </div>
      <div className="visit-panels">
        {panels.map((panel, index) => {
          const content = t.choices[index];
          return (
            <section
              key={panel.id}
              id={`${id}-panel-${panel.id}`}
              className="visit-panel"
              role="tabpanel"
              aria-labelledby={`${id}-tab-${panel.id}`}
              tabIndex={0}
              hidden={selected !== index}
            >
              <div className="visit-photo">
                <Image src={panel.image} alt={content.alt} fill sizes="(max-width: 767px) calc(100vw - 40px), (min-width: 1440px) 608px, 44vw" loading="lazy" className="photo-cover" />
              </div>
              <div className="visit-copy">
                <p className="visit-motto"><em>{content.motto}</em></p>
                <h3 id={`${id}-title-${panel.id}`}>{content.title}</h3>
                <p>{content.body}</p>
                <ul className="visit-steps">
                  {content.steps.map((step) => {
                    const Icon = stepIcons[step.icon];
                    return <li key={step.title}><Icon /><div><h4>{step.title}</h4><p>{step.body}</p></div></li>;
                  })}
                </ul>
                <div className="visit-actions inline-actions">
                  <a className="button button-primary" href={panel.href} data-track={`visit_${panel.id}`}>{content.primary}</a>
                  <a className="text-link" href={panel.secondaryHref} data-track={`visit_${panel.id}_${panel.secondaryHref === telHref ? 'call' : 'rooms'}`}>{content.secondary}</a>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}

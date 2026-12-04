'use client';

import Image from 'next/image';
import { useState } from 'react';
import { CoffeeIcon } from '@/components/icons';
import { menuItems, type MenuCategory } from '@/data/menu';
import { messengerHref } from '@/data/site';
import type { Locale } from '@/lib/i18n/config';

const labels = {
  vi: {
    title: 'Hôm nay bạn uống gì?',
    empty: 'Menu hiện tại và giá món được quán cung cấp trực tiếp qua Messenger. Nhắn để hỏi món bạn thích trước khi ghé.',
    ask: 'Hỏi menu hôm nay',
    filters: 'Lọc menu theo nhóm món',
    all: 'Tất cả',
    coffee: 'Cà phê',
    tea: 'Trà',
    other: 'Món khác',
    count: 'món trong nhóm đang chọn',
    note: 'Liên hệ quán để xác nhận món còn phục vụ và giá vào ngày bạn ghé.',
  },
  en: {
    title: 'What would you like today?',
    empty: 'Ask us on Messenger for the current menu and prices. Check your favourite drink with the cafe before you visit.',
    ask: 'Ask for today’s menu',
    filters: 'Filter the menu by category',
    all: 'All',
    coffee: 'Coffee',
    tea: 'Tea',
    other: 'Other',
    count: 'items in the selected category',
    note: 'Contact the cafe to confirm availability and prices for your visit.',
  },
} as const;

const categoryOrder: MenuCategory[] = ['coffee', 'tea', 'other'];

export function CafeMenu({ locale }: { locale: Locale }) {
  const [category, setCategory] = useState<MenuCategory | 'all'>('all');
  const t = labels[locale];
  const askLink = (
    <a
      className="button button-light"
      href={messengerHref}
      target="_blank"
      rel="noopener noreferrer"
      data-track="cafe_menu"
    >
      {t.ask}
    </a>
  );

  if (menuItems.length === 0) {
    return (
      <div className="cafe-menu menu-empty">
        <div className="menu-invite">
          <span className="menu-icon" aria-hidden="true"><CoffeeIcon /></span>
          <div><h3>{t.title}</h3><p>{t.empty}</p></div>
        </div>
        {askLink}
      </div>
    );
  }

  const categories = categoryOrder.filter((key) => menuItems.some((item) => item.category === key));
  const filteredItems = category === 'all'
    ? menuItems
    : menuItems.filter((item) => item.category === category);
  const currency = new Intl.NumberFormat(locale === 'vi' ? 'vi-VN' : 'en-GB', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  });

  return (
    <div className="cafe-menu" aria-labelledby="cafe-menu-title">
      <h3 id="cafe-menu-title">{t.title}</h3>
      <div className="menu-filters" role="group" aria-label={t.filters}>
        {(['all', ...categories] as const).map((key) => (
          <button
            key={key}
            type="button"
            className="filter-button"
            aria-pressed={category === key}
            onClick={() => setCategory(key)}
            data-track="cafe_menu_filter"
          >
            {t[key]}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {filteredItems.length} {t.count}
      </p>
      <ul className="menu-list">
        {filteredItems.map((item) => (
          <li className="menu-item" key={item.id}>
            {item.image && (
              <Image
                src={item.image}
                alt={item.name[locale]}
                width={96}
                height={96}
                sizes="96px"
                loading="lazy"
              />
            )}
            <div className="menu-item-copy">
              <h4>{item.name[locale]}</h4>
              {item.description?.[locale] && <p>{item.description[locale]}</p>}
            </div>
            <span className="menu-item-price">{currency.format(item.price)}</span>
          </li>
        ))}
      </ul>
      <p className="menu-note">{t.note}</p>
      {askLink}
    </div>
  );
}

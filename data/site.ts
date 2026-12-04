function publicOrigin(value: string | undefined): string {
  try {
    const url = new URL(value || 'https://huong-giang-cafe-motel.vercel.app');
    if (!['https:', 'http:'].includes(url.protocol)) throw new Error('Invalid origin');
    return url.origin;
  } catch {
    return 'https://huong-giang-cafe-motel.vercel.app';
  }
}

export const site = {
  name: 'Hương Giang Coffee and Motel',
  shortName: 'Hương Giang',
  url: publicOrigin(process.env.NEXT_PUBLIC_SITE_URL),
  ogImage: '/og',

  phone: '02963711688',
  phoneDisplay: '0296 371 1688',
  zaloPhone: '842963711688',

  // Publish an email only after its destination has been verified by the owner.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'huonggiangcoffeeandhotel@gmail.com',

  address: {
    vi: 'Đường tỉnh 943, Núi Sập, An Giang',
    en: 'Provincial Road 943, Nui Sap, An Giang, Vietnam',
  },
  hours: {
    reception: '24/7',
    cafe: '06:00 – 18:30',
  },
  timeZone: 'Asia/Ho_Chi_Minh',

  geo: {
    lat: 10.2606131,
    lng: 105.2579117,
  },

  social: {
    facebook: 'https://www.facebook.com/coffeeandmotelhuonggiang/',
    facebookHandle: 'coffeeandmotelhuonggiang',
    messenger: 'https://m.me/coffeeandmotelhuonggiang',
    instagram: '',
  },

  mapsUrl: 'https://maps.app.goo.gl/wBJbmpv8JdnfDnYVA',

  mapsEmbed:
    'https://www.google.com/maps?q=10.2606131,105.2579117&hl=vi&z=17&output=embed',
} as const;

export type Site = typeof site;

export const telHref = `tel:${site.phone.replace(/\s+/g, '')}`;
export const zaloHref = `https://zalo.me/${site.zaloPhone}`;
export const messengerHref = site.social.messenger;
export const facebookHref = site.social.facebook;

export type AmenityId = 'ac' | 'wifi' | 'cable-tv' | 'hot-water';

export type RoomId = 'standard-double' | 'deluxe-twin' | 'family-suite';

export type Room = {
  id: RoomId;
  pricePerNight: number;
  size: string;
  amenityIds: AmenityId[];
  image: string;
  capacity: number;
  bedCount: number;
  gallery: string[];
  imageIllustrative: boolean;
};

export const rooms: Room[] = [
  {
    id: 'standard-double',
    pricePerNight: 200_000,
    size: '16 m²',
    amenityIds: ['ac', 'wifi', 'cable-tv', 'hot-water'],
    image: '/images/rooms/2people.jpg',
    capacity: 2,
    bedCount: 1,
    gallery: ['/images/rooms/2people.jpg', '/images/rooms/2people_1.jpg'],
    imageIllustrative: false,
  },
  {
    id: 'deluxe-twin',
    pricePerNight: 300_000,
    size: '22 m²',
    amenityIds: ['ac', 'wifi', 'cable-tv', 'hot-water'],
    image: '/images/rooms/2people_1.jpg',
    capacity: 3,
    bedCount: 2,
    gallery: ['/images/rooms/2people_1.jpg'],
    imageIllustrative: true,
  },
  {
    id: 'family-suite',
    pricePerNight: 500_000,
    size: '28 m²',
    amenityIds: ['ac', 'wifi', 'cable-tv', 'hot-water'],
    image: '/images/rooms/8people.jpg',
    capacity: 4,
    bedCount: 2,
    gallery: ['/images/rooms/8people.jpg'],
    imageIllustrative: false,
  },
];

export function formatPrice(value: number, locale: 'vi' | 'en'): string {
  if (locale === 'vi') {
    return value.toLocaleString('vi-VN') + 'đ';
  }
  return value.toLocaleString('en-US') + ' VND';
}

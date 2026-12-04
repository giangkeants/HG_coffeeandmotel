export type GalleryId =
  | 'cafe-bar'
  | 'cafe-latte'
  | 'room-bed'
  | 'cafe-table'
  | 'room-deluxe'
  | 'exterior-front'
  | 'cafe-pour'
  | 'room-family'
  | 'cafe-corner';

export type GalleryItem = {
  id: GalleryId;
  src: string;
  category: 'cafe' | 'room' | 'exterior';
  width: number;
  height: number;
  alt?: { vi: string; en: string };
  illustrative?: boolean;
};

export const gallery: GalleryItem[] = [
  { id: 'cafe-bar', src: '/images/cafe/cafe.jpg', category: 'cafe', width: 1440, height: 1920, alt: { vi: 'Không gian quán với dãy đèn trang trí', en: 'Cafe seating beneath a canopy of lights' } },
  { id: 'room-bed', src: '/images/rooms/2people.jpg', category: 'room', width: 1280, height: 960, alt: { vi: 'Phòng nghỉ giường đôi tại Hương Giang', en: 'A double room at Huong Giang' } },
  { id: 'cafe-table', src: '/images/cafe/cafe_view.jpg', category: 'cafe', width: 1440, height: 1920, alt: { vi: 'Góc nhìn từ quán ra đường', en: 'The street view from the cafe' } },
  { id: 'room-deluxe', src: '/images/rooms/2people_1.jpg', category: 'room', width: 964, height: 1280, alt: { vi: 'Một góc phòng nghỉ và cửa sổ', en: 'A room corner beside the window' } },
  { id: 'exterior-front', src: '/images/cafe/bg.jpg', category: 'exterior', width: 1920, height: 1440, alt: { vi: 'Mặt tiền Hương Giang vào buổi tối', en: 'Huong Giang after dusk' } },
  { id: 'room-family', src: '/images/rooms/8people.jpg', category: 'room', width: 1280, height: 960, alt: { vi: 'Không gian phòng dành cho nhóm', en: 'The shared room for a group stay' } },
];

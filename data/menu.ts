export type MenuCategory = 'coffee' | 'tea' | 'other';

export type MenuItem = {
  id: string;
  category: MenuCategory;
  name: { vi: string; en: string };
  description?: { vi: string; en: string };
  /** Confirmed price in Vietnamese dong, entered as a whole number. */
  price: number;
  /** Optional photo of the actual item, preferably a local /images/ path. */
  image?: string;
};

// Publish items only after the owner confirms their names, descriptions and prices.
// Entry shape (replace every placeholder with confirmed information):
// { id: 'stable-item-id', category: 'coffee', name: { vi: 'Tên món', en: 'Item name' },
//   description: { vi: 'Mô tả đã xác nhận', en: 'Confirmed description' },
//   price: /* confirmed whole VND amount */, image: '/images/menu/actual-photo.jpg' }
export const menuItems: MenuItem[] = [];

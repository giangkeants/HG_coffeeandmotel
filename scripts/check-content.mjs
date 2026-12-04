import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { rooms } from '../data/rooms.ts';
import { gallery } from '../data/gallery.ts';
import { site } from '../data/site.ts';
import { menuItems } from '../data/menu.ts';

const publicDirectory = path.resolve(fileURLToPath(new URL('../public/', import.meta.url)));
const validAmenities = new Set(['ac', 'wifi', 'cable-tv', 'hot-water']);

function checkLocalImage(source, context) {
  assert.equal(typeof source, 'string', `${context}: missing image path`);
  assert.ok(source.startsWith('/images/'), `${context}: use a local image in /images/`);
  const resolved = path.resolve(publicDirectory, `.${source}`);
  assert.ok(resolved.startsWith(`${publicDirectory}${path.sep}`), `${context}: invalid image path`);
  assert.ok(existsSync(resolved), `${context}: image not found: ${source}`);
}

assert.ok(rooms.length > 0, 'Publish at least one room type');
assert.equal(new Set(rooms.map((room) => room.id)).size, rooms.length, 'Room IDs must be unique');
for (const room of rooms) {
  assert.match(room.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Room ID must be a safe URL slug');
  assert.ok(Number.isSafeInteger(room.pricePerNight) && room.pricePerNight > 0, `${room.id}: invalid VND rate`);
  assert.ok(Number.isSafeInteger(room.capacity) && room.capacity > 0, `${room.id}: invalid capacity`);
  assert.ok(Number.isSafeInteger(room.bedCount) && room.bedCount > 0, `${room.id}: invalid bed count`);
  assert.ok(room.amenityIds.every((id) => validAmenities.has(id)), `${room.id}: unknown amenity`);
  assert.equal(typeof room.imageIllustrative, 'boolean', `${room.id}: declare whether the image is illustrative`);
  checkLocalImage(room.image, room.id);
  assert.ok(room.gallery.length > 0, `${room.id}: missing room photos`);
  room.gallery.forEach((source) => checkLocalImage(source, room.id));
}

assert.equal(new Set(gallery.map((item) => item.id)).size, gallery.length, 'Gallery IDs must be unique');
for (const item of gallery) {
  checkLocalImage(item.src, item.id);
  assert.ok(item.width > 0 && item.height > 0, `${item.id}: invalid image dimensions`);
  for (const locale of ['vi', 'en']) {
    assert.ok(item.alt?.[locale]?.trim(), `${item.id}: missing ${locale} alternative text`);
  }
}

assert.equal(new Set(menuItems.map((item) => item.id)).size, menuItems.length, 'Menu IDs must be unique');
for (const item of menuItems) {
  assert.match(item.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Menu ID must be a safe slug');
  assert.ok(['coffee', 'tea', 'other'].includes(item.category), `${item.id}: invalid menu category`);
  assert.ok(Number.isSafeInteger(item.price) && item.price >= 0, `${item.id}: invalid VND price`);
  for (const locale of ['vi', 'en']) assert.ok(item.name[locale]?.trim(), `${item.id}: missing ${locale} name`);
  if (item.image) checkLocalImage(item.image, item.id);
}

assert.match(site.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Contact email must be valid');
assert.notEqual(site.email, 'hello@huonggiangcafemotel.vn', 'Replace the unverified placeholder inbox');
assert.ok(['https:', 'http:'].includes(new URL(site.url).protocol), 'Invalid public site origin');
if (site.ogImage === '/og') {
  assert.ok(existsSync(new URL('../app/og/route.tsx', import.meta.url)), 'Missing branded Open Graph route');
} else {
  checkLocalImage(site.ogImage, 'Open Graph');
}
console.log(`Content checks passed: ${rooms.length} room types, ${gallery.length} gallery images and verified contact format.`);

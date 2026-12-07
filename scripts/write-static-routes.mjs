import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { CATEGORIES } from '../src/config/hoodStore.js';

const { products } = JSON.parse(await readFile(
  new URL('../src/data/uploadedCatalogue.json', import.meta.url), 'utf8',
));
const routes = [
  'shop', 'search', 'collections', 'about', 'contact', 'faq', 'size-guide',
  'cart', 'wishlist', 'checkout',
  ...CATEGORIES.map(category => `collections/${category.slug}`),
  ...products.filter(product => product.status === 'published').map(product => `product/${product.id}`),
];

await Promise.all(routes.map(async route => {
  const directory = join('dist', route);
  await mkdir(directory, { recursive: true });
  await copyFile('dist/index.html', join(directory, 'index.html'));
}));

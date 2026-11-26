import { Db } from './db';
import { Product } from './models';

const CATEGORIES = {
  bread: 'Bread',
  dairy: 'Dairy',
  fruits: 'Fruits',
  seasonings: 'Seasonings and Spices',
  vegetables: 'Vegetables',
};

const image = (text: string) => `https://placehold.co/400x300?text=${encodeURIComponent(text)}`;

const PRODUCTS: Product[] = [
  { title: 'Freshly Baked Bread', price: 3, category: 'bread', imageUrl: image('Bread') },
  { title: 'Milk', price: 1.5, category: 'dairy', imageUrl: image('Milk') },
  { title: 'Spinach', price: 2.5, category: 'vegetables', imageUrl: image('Spinach') },
  { title: 'Avocado', price: 1.75, category: 'fruits', imageUrl: image('Avocado') },
  { title: 'Cinnamon Sticks', price: 0.5, category: 'seasonings', imageUrl: image('Cinnamon') },
];

/** First run only: the categories and a few products (the course added these in the Firebase console). */
export function seed(db: Db): void {
  if (db.snapshot('categories')) return;
  for (const [key, name] of Object.entries(CATEGORIES)) db.set(`categories/${key}`, { name });
  for (const product of PRODUCTS) db.push('products', product);
}

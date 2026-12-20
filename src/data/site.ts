// All business data is fictional — this is a demo concept by fovae.dev.

export const site = {
  name: 'Saltwater Coffee',
  tagline: 'Coffee, bakes & brunch, a few steps from the Atlantic.',
  description:
    'Saltwater Coffee — a small seaside café in Strandhill, Co. Sligo. Specialty coffee, bakes made in-house, brunch and smoothies. Open daily 8:00–17:00. (Demo concept, fictional business.)',
  address: {
    street: 'Shore Road',
    locality: 'Strandhill',
    region: 'Co. Sligo',
    country: 'Ireland',
    countryCode: 'IE',
  },
  // Approximate centre of Strandhill village, for the map link only.
  geo: { lat: 54.2706, lng: -8.6028 },
  phone: '+353 71 000 0000',
  phoneHref: 'tel:+353710000000',
  email: 'hello@example.com',
  instagram: 'https://www.instagram.com/',
  facebook: 'https://www.facebook.com/',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Shore+Road%2C+Strandhill%2C+Co.+Sligo',
  demoUrl: 'https://fovae.dev',
};

export type Tag = 'V' | 'VG' | 'GF';

export interface MenuItem {
  name: string;
  desc?: string;
  price: number;
  tags?: Tag[];
}

export interface MenuSection {
  id: string;
  title: string;
  note?: string;
  items: MenuItem[];
}

export const menu: MenuSection[] = [
  {
    id: 'coffee',
    title: 'Coffee',
    note: 'Single-origin espresso, roasted in Ireland. Oat, almond or soya +€0.40.',
    items: [
      { name: 'Espresso', price: 2.9, tags: ['VG', 'GF'] },
      { name: 'Americano', price: 3.4, tags: ['VG', 'GF'] },
      { name: 'Flat white', price: 3.9, tags: ['V', 'GF'] },
      { name: 'Cappuccino', price: 3.9, tags: ['V', 'GF'] },
      { name: 'Latte', price: 4.1, tags: ['V', 'GF'] },
      { name: 'Mocha', desc: 'Dark chocolate, a pinch of sea salt', price: 4.6, tags: ['V', 'GF'] },
      { name: 'Batch brew', desc: 'Filter of the week — ask what’s on', price: 3.6, tags: ['VG', 'GF'] },
      { name: 'Iced latte', price: 4.5, tags: ['V', 'GF'] },
    ],
  },
  {
    id: 'brunch',
    title: 'Breakfast & Brunch',
    note: 'Served 8:00–15:00. Sourdough from our own oven; GF bread available.',
    items: [
      {
        name: 'The Shore Road breakfast',
        desc: 'Free-range eggs, streaky bacon, sausage, roast tomato, mushrooms, sourdough',
        price: 15.5,
      },
      {
        name: 'Smashed avocado',
        desc: 'Sourdough, chilli, lime, dukkah, pickled red onion',
        price: 12.5,
        tags: ['VG'],
      },
      {
        name: 'Shakshuka',
        desc: 'Baked eggs, spiced tomato & pepper, feta, herbs, toast',
        price: 13.5,
        tags: ['V'],
      },
      {
        name: 'Buttermilk pancakes',
        desc: 'Blueberries, crème fraîche, maple',
        price: 11.5,
        tags: ['V'],
      },
      {
        name: 'Low-tide porridge',
        desc: 'Oats, stewed apple, toasted seeds, brown sugar',
        price: 7.5,
        tags: ['VG', 'GF'],
      },
      {
        name: 'Toastie of the day',
        desc: 'Sourdough, Irish cheddar, house pickle — ask at the counter',
        price: 10.5,
        tags: ['V'],
      },
    ],
  },
  {
    id: 'bakes',
    title: 'Bakes',
    note: 'Baked here every morning from 6 — when they’re gone, they’re gone.',
    items: [
      { name: 'Butter croissant', price: 3.2, tags: ['V'] },
      { name: 'Almond croissant', price: 4.2, tags: ['V'] },
      { name: 'Cardamom knot', price: 3.9, tags: ['V'] },
      { name: 'Brown butter choc-chip cookie', price: 3.0, tags: ['V'] },
      { name: 'Lemon & polenta cake', price: 4.2, tags: ['V', 'GF'] },
      { name: 'Scone, jam & cream', desc: 'Plain or fruit', price: 3.8, tags: ['V'] },
      { name: 'Banana & date loaf', price: 3.8, tags: ['VG'] },
      { name: 'Treacle brown bread', desc: 'Slice with butter', price: 3.0, tags: ['V'] },
    ],
  },
  {
    id: 'drinks',
    title: 'Drinks',
    items: [
      { name: 'High tide smoothie', desc: 'Berries, banana, apple, spinach', price: 6.5, tags: ['VG', 'GF'] },
      { name: 'Low tide smoothie', desc: 'Banana, oat, date, cinnamon', price: 6.5, tags: ['VG', 'GF'] },
      { name: 'Fresh orange juice', price: 4.5, tags: ['VG', 'GF'] },
      { name: 'Hot chocolate', desc: 'Topped with cream on request', price: 4.2, tags: ['V', 'GF'] },
      { name: 'Chai latte', price: 4.2, tags: ['V', 'GF'] },
      { name: 'Loose-leaf tea', desc: 'Breakfast, green, peppermint', price: 3.0, tags: ['VG', 'GF'] },
      { name: 'Kombucha', desc: 'Brewed in Co. Sligo', price: 4.5, tags: ['VG', 'GF'] },
    ],
  },
];

/** 0 = Monday … 6 = Sunday */
export const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;

/** Opening hours as minutes from midnight. Summer (June–August) weekends close at 18:00. */
export const hours = {
  open: 8 * 60,
  close: 17 * 60,
  summerWeekendClose: 18 * 60,
  summerMonths: [6, 7, 8],
};

export const reviews = [
  {
    name: 'Aoife M.',
    text: 'Came in salty and frozen after a winter surf — flat white and an almond croissant fixed everything. Dog got a biscuit too.',
  },
  {
    name: 'Tom R.',
    text: 'Proper sourdough and the porridge is the best thing on a grey morning. Grab the window seat and watch the waves.',
  },
  {
    name: 'Lena K.',
    text: 'We stopped on the Wild Atlantic Way and ended up coming back the next day for brunch. Friendly, fast, lovely bakes.',
  },
];

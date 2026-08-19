// Product catalog for Paradise Nursery.
// Thumbnails use Unsplash's public "source" endpoint so no local assets are required.
// Swap these URLs for your own photography any time.

const img = (seed) => `https://source.unsplash.com/collection/9962316/300x300?sig=${seed}`;

export const productCategories = [
  {
    category: 'Air-Purifying Plants',
    plants: [
      { name: 'Snake Plant', price: 24.99, image: img(1) },
      { name: 'Peace Lily', price: 29.99, image: img(2) },
      { name: 'Spider Plant', price: 18.99, image: img(3) },
      { name: 'Areca Palm', price: 34.99, image: img(4) },
      { name: 'Boston Fern', price: 21.99, image: img(5) },
      { name: 'Rubber Plant', price: 27.99, image: img(6) },
    ],
  },
  {
    category: 'Succulents & Cacti',
    plants: [
      { name: 'Echeveria', price: 14.99, image: img(7) },
      { name: 'Barrel Cactus', price: 16.99, image: img(8) },
      { name: 'Jade Plant', price: 15.99, image: img(9) },
      { name: 'Aloe Vera', price: 13.99, image: img(10) },
      { name: 'Zebra Haworthia', price: 12.99, image: img(11) },
      { name: 'String of Pearls', price: 17.99, image: img(12) },
    ],
  },
  {
    category: 'Tropical Plants',
    plants: [
      { name: 'Monstera Deliciosa', price: 39.99, image: img(13) },
      { name: 'Fiddle Leaf Fig', price: 44.99, image: img(14) },
      { name: 'Bird of Paradise', price: 49.99, image: img(15) },
      { name: 'Calathea Orbifolia', price: 26.99, image: img(16) },
      { name: 'Philodendron Birkin', price: 31.99, image: img(17) },
      { name: 'Pothos Marble Queen', price: 19.99, image: img(18) },
    ],
  },
];

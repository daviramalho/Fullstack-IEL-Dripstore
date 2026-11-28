export const products = [
  { id: 1, name: 'Tênis Nike Revolution 6', image: '/product-thumb-1.jpeg', price: 219, priceDiscount: 149.9, brand: 'nike', category: 'tenis', gender: 'masculino', state: 'novo' },
  { id: 2, name: 'Tênis Adidas Duramo SL', image: '/product-thumb-2.jpeg', price: 249.9, brand: 'adidas', category: 'tenis', gender: 'feminino', state: 'novo' },
  { id: 3, name: 'Tênis Puma Carina Street', image: '/product-thumb-3.jpeg', price: 199.9, brand: 'puma', category: 'tenis', gender: 'feminino', state: 'usado' },
  { id: 4, name: 'Tênis Asics Gel Nimbus', image: '/product-thumb-4.jpeg', price: 399, priceDiscount: 329.9, brand: 'asics', category: 'tenis', gender: 'unissex', state: 'novo' },
  { id: 5, name: 'Tênis Nike Air Max Dawn', image: '/product-thumb-5.jpeg', price: 599.9, brand: 'nike', category: 'tenis', gender: 'masculino', state: 'novo' },
  { id: 6, name: 'Tênis Adidas Ultraboost', image: '/product-thumb-6.jpeg', price: 799.9, priceDiscount: 639.9, brand: 'adidas', category: 'tenis', gender: 'unissex', state: 'usado' },
  { id: 7, name: 'Tênis Puma Smash V2', image: '/product-thumb-7.jpeg', price: 179.9, brand: 'puma', category: 'tenis', gender: 'masculino', state: 'novo' },
  { id: 8, name: 'Tênis Asics Gel Kayano', image: '/product-thumb-8.jpeg', price: 449.9, brand: 'asics', category: 'tenis', gender: 'feminino', state: 'novo' },
];

export const homeSlides = [
  { src: '/home-slide-1.jpeg' },
  { src: '/home-slide-2.jpeg' },
  { src: '/home-slide-3.jpeg' },
  { src: '/home-slide-4.jpeg' },
  { src: '/home-slide-5.jpeg' },
  { src: '/home-slide-6.jpeg' },
  { src: '/home-slide-7.jpeg' },
  { src: '/home-slide-8.jpeg' },
];

export const productImages = [1, 2, 3, 4, 5].map((n) => ({ src: `/product-image-${n}.jpeg` }));

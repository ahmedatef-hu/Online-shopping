// Mock product data for testing
// Includes edge cases like long names, various prices

import blackRunningShoes from '../img/Black Running Shoes.jfif';
import blueDenimJeans from '../img/Blue Denim Jeans.jfif';
import denimJacket from '../img/Denim Jacket.jfif';
import graySweatpants from '../img/Gray Sweatpants.jfif';
import greenPoloShirt from '../img/Green Polo Shirt.jfif';
import redHoodie from '../img/Red Hoodie.jfif';
import vintageGraphicTee from '../img/Vintage Graphic Tee.jfif';
import whiteSneakers from '../img/White Sneakers.jfif';

export const products = [
  {
    id: 1,
    name: 'Classic White T-Shirt',
    nameAr: 'تيشيرت أبيض كلاسيكي',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop',
    description: 'A comfortable classic white t-shirt made from 100% cotton. Perfect for everyday wear.',
    category: 'T-Shirts',
    categoryAr: 'تيشيرتات',
    stock: 10
  },
  {
    id: 2,
    name: 'Blue Denim Jeans',
    nameAr: 'جينز أزرق',
    price: 79.99,
    image: blueDenimJeans,
    description: 'Stylish blue denim jeans with a modern fit. Durable and comfortable for all-day wear.',
    category: 'Pants',
    categoryAr: 'بناطيل',
    stock: 10
  },
  {
    id: 3,
    name: 'Black Leather Jacket',
    nameAr: 'جاكيت جلد أسود',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop',
    description: 'Premium black leather jacket with a sleek design. Perfect for a bold fashion statement.',
    category: 'Jackets',
    categoryAr: 'جاكيتات',
    stock: 10
  },
  {
    id: 4,
    name: 'Red Hoodie',
    nameAr: 'هودي أحمر',
    price: 49.99,
    image: redHoodie,
    description: 'Cozy red hoodie with a soft interior lining. Great for casual outings and chilly weather.',
    category: 'T-Shirts',
    categoryAr: 'تيشيرتات',
    stock: 10
  },
  {
    id: 5,
    name: 'Gray Sweatpants',
    nameAr: 'بنطلون رياضي رمادي',
    price: 39.99,
    image: graySweatpants,
    description: 'Comfortable gray sweatpants perfect for lounging or light exercise.',
    category: 'Pants',
    categoryAr: 'بناطيل',
    stock: 10
  },
  {
    id: 6,
    name: 'Green Polo Shirt',
    nameAr: 'بولو أخضر',
    price: 44.99,
    image: greenPoloShirt,
    description: 'Classic green polo shirt with a collar. Ideal for smart-casual occasions.',
    category: 'T-Shirts',
    categoryAr: 'تيشيرتات',
    stock: 10
  },
  {
    id: 7,
    name: 'Navy Blue Blazer',
    nameAr: 'بليزر أزرق كحلي',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&h=500&fit=crop',
    description: 'Elegant navy blue blazer for formal and business settings.',
    category: 'Jackets',
    categoryAr: 'جاكيتات',
    stock: 10
  },
  {
    id: 8,
    name: 'White Sneakers',
    nameAr: 'حذاء رياضي أبيض',
    searchTermsAr: 'كوتشي جزمة حذاء رياضي سنيكرز',
    price: 89.99,
    image: whiteSneakers,
    description: 'Trendy white sneakers with excellent cushioning and support.',
    category: 'Shoes',
    categoryAr: 'أحذية',
    stock: 10
  },
  {
    id: 9,
    name: 'Vintage Graphic Tee',
    nameAr: 'تيشيرت فينتج',
    price: 24.99,
    image: vintageGraphicTee,
    description: 'Vintage style graphic t-shirt with unique design. Perfect for casual wear.',
    category: 'T-Shirts',
    categoryAr: 'تيشيرتات',
    stock: 10
  },
  {
    id: 10,
    name: 'Black Running Shoes',
    nameAr: 'حذاء جري أسود',
    searchTermsAr: 'كوتشي جزمة حذاء رياضي جري',
    price: 79.99,
    image: blackRunningShoes,
    description: 'Comfortable running shoes with great support for your daily workout.',
    category: 'Shoes',
    categoryAr: 'أحذية',
    stock: 10
  },
  {
    id: 11,
    name: 'Casual Chinos',
    nameAr: 'بنطلون تشينو كاجوال',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=500&fit=crop',
    description: 'Comfortable chinos perfect for casual or smart-casual occasions.',
    category: 'Pants',
    categoryAr: 'بناطيل',
    stock: 10
  },
  {
    id: 12,
    name: 'Denim Jacket',
    nameAr: 'جاكيت جينز',
    price: 89.99,
    image: denimJacket,
    description: 'Classic denim jacket with a timeless style.',
    category: 'Jackets',
    categoryAr: 'جاكيتات',
    stock: 10
  }
];

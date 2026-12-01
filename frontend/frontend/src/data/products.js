
export const products = [
  {
    id: 1,
    brand: "Samsung",
    name: "Samsung Galaxy S24",
    description: "8GB RAM, 256GB Storage",
    category: "Mobiles",
    price: 79999,
    originalPrice: 89999,
    rating: 4.6,
    reviews: 1200,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",
    isFeatured: true
  },
  {
    id: 2,
    brand: "HP",
    name: "HP Pavilion Laptop",
    description: "Intel Core i5, 16GB RAM, 512GB SSD",
    category: "Laptops",
    price: 56999,
    originalPrice: 64999,
    rating: 4.4,
    reviews: 890,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700",
    isFeatured: true
  },
  {
    id: 3,
    brand: "boAt",
    name: "boAt Rockerz 550",
    description: "Wireless Bluetooth Headphones",
    category: "Electronics",
    price: 2499,
    originalPrice: 3999,
    rating: 4.5,
    reviews: 3100,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
    isFeatured: true
  },
  {
    id: 4,
    brand: "Noise",
    name: "Noise ColorFit Pro 5",
    description: "Smartwatch with AMOLED Display",
    category: "Electronics",
    price: 3499,
    originalPrice: 4999,
    rating: 4.3,
    reviews: 2400,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    isFeatured: true
  }

  // TO ADD A NEW PRODUCT:
  // 1. Add a new object with a unique id.
  // 2. Enter its brand, name, category, price and rating.
  // 3. Add its image URL.
  // ProductCard.jsx will display it automatically.
];

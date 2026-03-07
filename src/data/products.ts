// src/data/products.ts

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  inStock?: boolean;
  rating?: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 99.99,
    description: "High-quality wireless headphones with noise cancellation",
    image: "/images/headphones.jpg",
    category: "electronics",
    inStock: true,
    rating: 4.5
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 199.99,
    description: "Track your fitness and stay connected",
    image: "/images/smartwatch.jpg",
    category: "electronics",
    inStock: true,
    rating: 4.3
  },
  {
    id: 3,
    name: "Cotton T-Shirt",
    price: 24.99,
    description: "Comfortable cotton t-shirt for everyday wear",
    image: "/images/tshirt.jpg",
    category: "clothing",
    inStock: true,
    rating: 4.0
  },
  {
    id: 4,
    name: "Running Shoes",
    price: 79.99,
    description: "Lightweight running shoes for athletes",
    image: "/images/shoes.jpg",
    category: "footwear",
    inStock: true,
    rating: 4.7
  }
];

export const getProductById = (id: number): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getRelatedProducts = (category: string, currentId: number): Product[] => {
  return products.filter(product => product.category === category && product.id !== currentId);
};
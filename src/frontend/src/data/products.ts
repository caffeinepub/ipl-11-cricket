export type Category = "Men" | "Women" | "Kids" | "Home";

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  category: Category;
  rating: number;
  reviews: number;
  badge?: string;
}

export const products: Product[] = [
  // Men
  {
    id: 1,
    name: "Formal Shirt",
    price: 899,
    originalPrice: 1299,
    category: "Men",
    rating: 4.2,
    reviews: 128,
    badge: "TRENDING",
  },
  {
    id: 2,
    name: "Slim Fit Jeans",
    price: 1299,
    originalPrice: 1799,
    category: "Men",
    rating: 4.5,
    reviews: 256,
    badge: "BESTSELLER",
  },
  {
    id: 3,
    name: "Sports Sneakers",
    price: 1999,
    originalPrice: 2799,
    category: "Men",
    rating: 4.3,
    reviews: 89,
  },
  {
    id: 4,
    name: "Polo T-Shirt",
    price: 499,
    originalPrice: 799,
    category: "Men",
    rating: 4.1,
    reviews: 312,
  },
  // Women
  {
    id: 5,
    name: "Floral Kurti",
    price: 799,
    originalPrice: 1199,
    category: "Women",
    rating: 4.4,
    reviews: 203,
    badge: "NEW",
  },
  {
    id: 6,
    name: "Ethnic Saree",
    price: 2499,
    originalPrice: 3499,
    category: "Women",
    rating: 4.7,
    reviews: 145,
    badge: "PREMIUM",
  },
  {
    id: 7,
    name: "Casual Dress",
    price: 1199,
    originalPrice: 1699,
    category: "Women",
    rating: 4.2,
    reviews: 178,
  },
  {
    id: 8,
    name: "Handbag",
    price: 1599,
    originalPrice: 2299,
    category: "Women",
    rating: 4.6,
    reviews: 94,
  },
  // Kids
  {
    id: 9,
    name: "School Bag",
    price: 699,
    originalPrice: 999,
    category: "Kids",
    rating: 4.3,
    reviews: 167,
  },
  {
    id: 10,
    name: "Kids T-Shirt Pack",
    price: 499,
    originalPrice: 749,
    category: "Kids",
    rating: 4.1,
    reviews: 243,
    badge: "PACK OF 3",
  },
  {
    id: 11,
    name: "Kids Sneakers",
    price: 899,
    originalPrice: 1299,
    category: "Kids",
    rating: 4.4,
    reviews: 112,
  },
  {
    id: 12,
    name: "Cartoon Pajamas",
    price: 399,
    originalPrice: 599,
    category: "Kids",
    rating: 4.5,
    reviews: 89,
  },
  // Home
  {
    id: 13,
    name: "Cotton Bedsheet Set",
    price: 999,
    originalPrice: 1499,
    category: "Home",
    rating: 4.3,
    reviews: 334,
    badge: "BESTSELLER",
  },
  {
    id: 14,
    name: "Stainless Steel Cookware",
    price: 1799,
    originalPrice: 2499,
    category: "Home",
    rating: 4.6,
    reviews: 127,
  },
];

export function getProductImage(id: number): string {
  return `https://picsum.photos/seed/brj${id}/400/400`;
}

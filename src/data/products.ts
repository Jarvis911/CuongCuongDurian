export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
}

export const products: Product[] = [
  {
    id: "ri6-loai-1",
    name: "Sầu Riêng Ri6 Loại 1",
    price: 145000,
    rating: 4.9,
    reviews: 328,
    image: "/images/products/ri6-loai-1.jpg",
    badge: "Bán chạy",
  },
  {
    id: "monthong-premium",
    name: "Sầu Riêng Monthong Premium",
    price: 189000,
    rating: 4.8,
    reviews: 256,
    image: "/images/products/monthong-premium.jpg",
    badge: "Cao cấp",
  },
  {
    id: "sau-rieng-cap-dong",
    name: "Sầu Riêng Cấp Đông Nguyên Trái",
    price: 125000,
    rating: 4.7,
    reviews: 189,
    image: "/images/products/cap-dong-nguyen-trai.jpg",
  },
  {
    id: "com-sau-rieng-cup",
    name: "Cơm Sầu Riêng Ri6 (Hộp 400g)",
    price: 159000,
    rating: 4.9,
    reviews: 412,
    image: "/images/products/com-sau-rieng-cup.jpg",
    badge: "Best Seller",
  },
  {
    id: "sau-rieng-say-deo",
    name: "Sầu Riêng Sấy Dẻo (Túi 250g)",
    price: 89000,
    rating: 4.6,
    reviews: 167,
    image: "/images/products/sau-rieng-say-deo.jpg",
    badge: "Mới",
  },
];

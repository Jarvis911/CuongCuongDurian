export interface DurianVariety {
  id: string;
  name: string;
  slug: string;
  origin: string;
  description: string;
  taste: string;
  images: string[];
  priceRange: string;
  harvestSeason: string;
}

export const varieties: DurianVariety[] = [
  {
    id: "ri6",
    name: "Sầu Riêng Ri6",
    slug: "sau-rieng-ri6",
    origin: "Việt Nam (Tây Nguyên, Đồng bằng sông Cửu Long)",
    description:
      "Ri6 là giống sầu riêng nội địa được ưa chuộng nhất tại Việt Nam với vị ngọt thanh đặc trưng. Cây Ri6 có khả năng thích nghi tốt với khí hậu nhiệt đới, cho năng suất cao và ổn định. Trái có hình oval, gai nhọn đều, cơm vàng tươi dày cùi.",
    taste:
      "Vị ngọt thanh tự nhiên, béo nhẹ, ít xơ. Hậu vị thơm dịu, không gắt mùi như một số giống khác. Đây là lựa chọn hoàn hảo cho người mới làm quen với sầu riêng.",
    images: ["/images/ri6-1.jpg", "/images/ri6-2.jpg", "/images/ri6-3.jpg"],
    priceRange: "80.000 - 150.000 VNĐ/kg",
    harvestSeason: "Tháng 5 - Tháng 8 (vụ chính), Tháng 11 - Tháng 1 (vụ nghịch)",
  },
  {
    id: "monthong",
    name: "Sầu Riêng Monthong (Dona)",
    slug: "sau-rieng-monthong-dona",
    origin: "Thái Lan (được trồng phổ biến tại Đắk Lắk, Đắk Nông)",
    description:
      "Monthong hay còn gọi là Dona là giống sầu riêng Thái Lan nổi tiếng thế giới với múi to, hạt lép và cơm dày. Tại Việt Nam, giống này được trồng nhiều ở Tây Nguyên với chất lượng không thua kém hàng Thái. Trái to tròn đều, gai thưa, vỏ dày bảo quản tốt.",
    taste:
      "Cơm sầu béo ngậy, ngọt sâu, tan mềm trong miệng. Mùi thơm đậm đà đặc trưng nhưng không quá nồng. Hạt lép nên tỷ lệ ăn được rất cao.",
    images: [
      "/images/monthong-1.jpg",
      "/images/monthong-2.jpg",
      "/images/monthong-3.jpg",
    ],
    priceRange: "120.000 - 200.000 VNĐ/kg",
    harvestSeason: "Tháng 4 - Tháng 7 (vụ chính)",
  },
  {
    id: "musang-king",
    name: "Sầu Riêng Musang King",
    slug: "sau-rieng-musang-king",
    origin: "Malaysia (được trồng thử nghiệm tại Lâm Đồng, Đắk Lắk)",
    description:
      "Musang King được mệnh danh là 'Vua của các loại sầu riêng', là giống cao cấp nhất trên thị trường. Trái có đặc điểm nhận dạng riêng với đường ngôi sao ở đáy trái. Cơm vàng nghệ đậm, texture mịn như kem, hạt nhỏ lép.",
    taste:
      "Vị ngọt đậm đà pha chút đắng nhẹ sang trọng, béo ngậy tan chảy. Mùi thơm nồng quyến rũ, hậu vị kéo dài. Đây là trải nghiệm ẩm thực đỉnh cao cho người sành sầu riêng.",
    images: [
      "/images/musang-king-1.jpg",
      "/images/musang-king-2.jpg",
      "/images/musang-king-3.jpg",
    ],
    priceRange: "350.000 - 600.000 VNĐ/kg",
    harvestSeason: "Tháng 6 - Tháng 8 (sản lượng hạn chế)",
  },
];

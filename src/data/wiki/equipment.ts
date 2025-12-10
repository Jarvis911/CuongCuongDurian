import type { FarmingEquipment } from "@/src/types/wiki";

/**
 * Farming Equipment Database (Thiết bị Nông nghiệp)
 * Tools and equipment for modern durian farming
 * Reference: Nhà cung cấp thiết bị nông nghiệp Đắk Lắk
 */

export const farmingEquipment: FarmingEquipment[] = [
  // ================================================================
  // HỆ THỐNG TƯỚI (IRRIGATION)
  // ================================================================
  {
    id: "auto-irrigation",
    name: "Hệ thống tưới tự động",
    nameEn: "Automatic Drip Irrigation System",
    category: "Irrigation",
    categoryVi: "Tưới tiêu",
    function: "Tưới nhỏ giọt tự động theo lịch hẹn giờ, tiết kiệm nước và công lao động. Duy trì độ ẩm đất ổn định, phù hợp cho vườn sầu riêng quy mô lớn.",
    description: `Hệ thống tưới nhỏ giọt tự động bao gồm: bồn chứa nước, máy bơm, bộ lọc, hệ thống ống dẫn chính và phụ, đầu tưới nhỏ giọt, và bộ điều khiển hẹn giờ. Có thể tích hợp bón phân qua hệ thống tưới (Fertigation).

**Thành phần chính:**
- Bồn chứa nước + Máy bơm áp lực
- Bộ lọc đĩa hoặc lọc lưới
- Ống PE/PVC chính (Ø50-75mm)
- Ống LDPE phụ (Ø16-20mm)
- Đầu tưới nhỏ giọt 4-8L/h
- Bộ điều khiển hẹn giờ (Timer)`,
    powerSource: "Electric",
    scale: "Stationary",
    specifications: {
      capacity: "4-8 lít/giờ/đầu tưới",
      power: "1-3HP (máy bơm)",
      coverage: "1-10 ha tùy thiết kế",
    },
    usageInstructions: [
      "Lắp đặt theo thiết kế kỹ thuật của nhà cung cấp",
      "Bố trí 4-8 đầu tưới/gốc tùy kích thước tán",
      "Cài đặt lịch tưới: mùa khô 2-3 lần/ngày, mùa mưa giảm hoặc tắt",
      "Kiểm tra bộ lọc và đầu tưới định kỳ để tránh tắc nghẽn",
    ],
    maintenanceTips: [
      "Vệ sinh bộ lọc mỗi tuần hoặc khi thấy áp suất giảm",
      "Xả khí cuối đường ống định kỳ",
      "Thay thế đầu tưới bị hỏng hoặc tắc",
      "Kiểm tra rò rỉ ống dẫn hàng tháng",
      "Bảo dưỡng máy bơm theo hướng dẫn nhà sản xuất",
    ],
    applicableStageIds: ["establishment", "post-harvest", "flower-induction", "fruit-development"],
    popularBrands: ["Netafim (Israel)", "Rivulis", "Toro", "Thiết bị Việt Nam"],
    priceRange: "15-50 triệu đồng/ha (tùy cấu hình)",
    images: ["/images/equipment/drip-irrigation.jpg"],
    slug: "he-thong-tuoi-tu-dong",
  },
  {
    id: "mist-sprayer",
    name: "Hệ thống phun sương",
    nameEn: "Mist Sprayer / Fogger System",
    category: "Irrigation",
    categoryVi: "Tưới tiêu",
    function: "Tạo sương mù làm mát vườn, tăng độ ẩm không khí, giảm stress nhiệt cho cây trong mùa khô nóng. Hỗ trợ kiểm soát nhện đỏ.",
    description: `Hệ thống phun sương sử dụng béc phun áp lực cao tạo hạt nước siêu nhỏ (<100 micron), bốc hơi nhanh giúp làm mát không khí. Thường lắp treo trên dàn cao hoặc trên tán cây.

**Ưu điểm:**
- Giảm nhiệt độ không khí 3-5°C
- Tăng độ ẩm tương đối 10-20%
- Hạn chế sự phát triển của nhện đỏ
- Tiết kiệm nước hơn tưới phun mưa thông thường`,
    powerSource: "Electric",
    scale: "Stationary",
    specifications: {
      capacity: "5-15 lít/giờ/béc",
      power: "2-5HP (máy bơm cao áp)",
      coverage: "1-5 ha tùy thiết kế",
    },
    usageInstructions: [
      "Lắp béc phun cách nhau 3-5m trên dàn cao 3-4m",
      "Bật phun 15-30 phút khi nhiệt độ >35°C",
      "Có thể kết hợp bộ điều khiển tự động theo nhiệt độ/độ ẩm",
    ],
    maintenanceTips: [
      "Vệ sinh béc phun mỗi tuần tránh tắc nghẽn",
      "Sử dụng nước sạch, qua lọc",
      "Kiểm tra áp suất máy bơm định kỳ",
    ],
    applicableStageIds: ["flower-induction", "flowering-setting"],
    popularBrands: ["Mist-Fan", "CoolMist", "Thiết bị Đài Loan"],
    priceRange: "20-80 triệu đồng/ha",
    images: ["/images/equipment/mist-sprayer.jpg"],
    slug: "he-thong-phun-suong",
  },

  // ================================================================
  // DỤNG CỤ CẮT TỈA (PRUNING)
  // ================================================================
  {
    id: "pruning-shears",
    name: "Kéo cắt cành chuyên dụng",
    nameEn: "Professional Pruning Shears",
    category: "Pruning",
    categoryVi: "Cắt tỉa",
    function: "Cắt tỉa cành nhỏ đến trung bình (Ø < 25mm) một cách chính xác, vết cắt gọn, giúp cây nhanh lành. Thiết yếu trong tạo tán và vệ sinh vườn.",
    description: `Kéo cắt cành chuyên dụng cho cây ăn trái có lưỡi làm từ thép carbon hoặc thép không gỉ, sắc bén và bền. Có hai loại chính:
- **Bypass (Lưỡi chéo):** Vết cắt gọn, phù hợp cành sống
- **Anvil (Lưỡi đe):** Lực cắt mạnh, phù hợp cành khô

**Các loại theo kích thước:**
- Kéo cầm tay (Hand pruner): Cành Ø < 25mm
- Kéo cắt cao (Lopper): Cành Ø 25-50mm
- Cưa cành (Pruning saw): Cành Ø > 50mm`,
    powerSource: "Manual",
    scale: "Handheld",
    specifications: {
      capacity: "Cành đường kính < 25mm (kéo tay)",
      material: "Lưỡi thép carbon/SK5, tay cầm nhôm hoặc nhựa ABS",
      weight: "200-400g",
    },
    usageInstructions: [
      "Chọn loại kéo phù hợp với đường kính cành",
      "Cắt nghiêng 45° phía trên mắt lá hoặc nhánh",
      "Vệ sinh lưỡi kéo bằng cồn trước khi cắt cây khác để tránh lây bệnh",
      "Không cắt cành quá lớn so với khả năng của kéo",
    ],
    maintenanceTips: [
      "Mài lưỡi kéo định kỳ bằng đá mài hoặc giũa",
      "Tra dầu bản lề sau mỗi lần sử dụng",
      "Lau khô sau khi dùng, tránh để gỉ sét",
      "Bảo quản nơi khô ráo, tránh ẩm",
    ],
    safetyPrecautions: [
      "Luôn đeo găng tay bảo hộ khi cắt tỉa",
      "Khóa lưỡi kéo khi không sử dụng",
      "Tránh để kéo trong tầm tay trẻ em",
    ],
    applicableStageIds: ["establishment", "post-harvest"],
    relatedEquipmentIds: ["loppers", "pruning-saw"],
    popularBrands: ["Felco (Thụy Sĩ)", "ARS (Nhật)", "Tramontina", "Fiskars"],
    priceRange: "150.000 - 1.500.000đ/cái (tùy thương hiệu)",
    images: ["/images/equipment/pruning-shears.jpg"],
    slug: "keo-cat-canh-chuyen-dung",
  },

  // ================================================================
  // THIẾT BỊ GIÁM SÁT (MONITORING)
  // ================================================================
  {
    id: "soil-ph-meter",
    name: "Máy đo pH đất",
    nameEn: "Soil pH Meter",
    category: "Monitoring",
    categoryVi: "Giám sát",
    function: "Đo độ pH (độ chua/kiềm) của đất, giúp điều chỉnh bón phân và cải tạo đất phù hợp. Sầu riêng phát triển tốt ở pH 5.5-6.5.",
    description: `Máy đo pH đất là thiết bị cầm tay giúp kiểm tra nhanh độ pH của đất. Có hai loại chính:
- **Loại que cắm (Analog):** Giá rẻ, không cần pin, độ chính xác thấp hơn
- **Loại điện tử (Digital):** Chính xác cao, cần hiệu chuẩn định kỳ

**Thông số pH lý tưởng cho sầu riêng:**
- pH tối ưu: 5.5 - 6.5
- pH < 5.0: Cần bón vôi để nâng pH
- pH > 7.0: Cần bón lưu huỳnh hoặc phân chua để hạ pH`,
    powerSource: "Battery",
    scale: "Handheld",
    specifications: {
      range: "pH 3.5 - 9.0",
      accuracy: "±0.1 pH (loại điện tử)",
      power: "Pin AG13 hoặc AAA",
    },
    usageInstructions: [
      "Hiệu chuẩn máy bằng dung dịch chuẩn trước khi dùng (loại điện tử)",
      "Làm ẩm đất nếu quá khô trước khi đo",
      "Cắm que đo xuống đất sâu 10-15cm",
      "Đợi 1-2 phút để kết quả ổn định",
      "Đo nhiều điểm trong vườn để có kết quả đại diện",
    ],
    maintenanceTips: [
      "Lau sạch que đo sau mỗi lần sử dụng",
      "Hiệu chuẩn định kỳ với dung dịch chuẩn",
      "Thay pin khi đèn báo yếu",
      "Bảo quản nơi khô ráo, tránh va đập",
    ],
    applicableStageIds: ["establishment", "post-harvest"],
    popularBrands: ["Hanna Instruments", "Milwaukee", "Bluelab", "EcoTestr"],
    priceRange: "200.000 - 2.000.000đ (tùy loại)",
    images: ["/images/equipment/soil-ph-meter.jpg"],
    slug: "may-do-ph-dat",
  },

  // ================================================================
  // THIẾT BỊ PHUN (SPRAYING)
  // ================================================================
  {
    id: "agricultural-drone",
    name: "Flycam phun thuốc nông nghiệp",
    nameEn: "Agricultural Spraying Drone (UAV)",
    category: "Spraying",
    categoryVi: "Phun xịt",
    function: "Phun thuốc BVTV và phân bón lá bằng drone, nhanh gấp 30-50 lần phun thủ công, tiết kiệm nhân công và giảm tiếp xúc hóa chất cho người lao động.",
    description: `Drone phun thuốc nông nghiệp (UAV - Unmanned Aerial Vehicle) là công nghệ hiện đại giúp phun thuốc chính xác, hiệu quả cao. 

**Ưu điểm:**
- Phun nhanh: 1-2 ha/giờ (so với 1-2 ha/ngày bằng tay)
- Phun đều, không bỏ sót vùng khó tiếp cận
- Giảm 30-50% lượng thuốc và nước so với phun thủ công
- An toàn cho người lao động (không tiếp xúc trực tiếp)
- Có thể phun vào sáng sớm/chiều tối, thời điểm tốt nhất

**Hạn chế:**
- Chi phí đầu tư ban đầu cao
- Cần đào tạo vận hành
- Phụ thuộc thời tiết (không bay khi mưa, gió mạnh)`,
    powerSource: "Battery",
    scale: "Portable",
    specifications: {
      capacity: "10-30 lít dung dịch/chuyến",
      power: "12000-22000mAh LiPo Battery",
      coverage: "1-2 ha/giờ",
      flightTime: "10-20 phút/lần sạc",
      sprayWidth: "4-8 mét",
    },
    usageInstructions: [
      "Khảo sát địa hình vườn, đánh dấu vật cản trước khi bay",
      "Thiết lập đường bay tự động hoặc điều khiển thủ công",
      "Pha thuốc theo nồng độ khuyến cáo của nhà sản xuất drone",
      "Bay ở độ cao 2-3m trên tán cây",
      "Tránh bay khi gió > 15km/h hoặc có mưa",
    ],
    maintenanceTips: [
      "Rửa sạch bồn chứa và vòi phun sau mỗi lần dùng",
      "Sạc pin đúng cách, không để pin cạn kiệt hoàn toàn",
      "Kiểm tra cánh quạt, động cơ trước mỗi chuyến bay",
      "Cập nhật firmware định kỳ",
      "Bảo dưỡng định kỳ tại trung tâm ủy quyền",
    ],
    safetyPrecautions: [
      "Tuân thủ quy định về không phận (nếu có)",
      "Không bay gần sân bay, khu vực cấm",
      "Đảm bảo người và gia súc tránh xa khu vực phun",
      "Mang theo thiết bị cứu hỏa phòng sự cố pin",
    ],
    applicableStageIds: ["establishment", "flowering-setting", "fruit-development"],
    popularBrands: ["DJI Agras", "XAG", "Hylio", "EFT (Trung Quốc)", "MG-1P"],
    priceRange: "150 - 500 triệu đồng/bộ",
    images: ["/images/equipment/agri-drone.jpg"],
    slug: "flycam-phun-thuoc-nong-nghiep",
  },
];

/** Get equipment by ID */
export const getEquipmentById = (id: string): FarmingEquipment | undefined => {
  return farmingEquipment.find((equip) => equip.id === id);
};

/** Get equipment by slug */
export const getEquipmentBySlug = (slug: string): FarmingEquipment | undefined => {
  return farmingEquipment.find((equip) => equip.slug === slug);
};

/** Get equipment by category */
export const getEquipmentByCategory = (category: FarmingEquipment["category"]): FarmingEquipment[] => {
  return farmingEquipment.filter((equip) => equip.category === category);
};

/** Get all irrigation equipment */
export const getIrrigationEquipment = (): FarmingEquipment[] => {
  return farmingEquipment.filter((equip) => equip.category === "Irrigation");
};

/** Get all monitoring equipment */
export const getMonitoringEquipment = (): FarmingEquipment[] => {
  return farmingEquipment.filter((equip) => equip.category === "Monitoring");
};

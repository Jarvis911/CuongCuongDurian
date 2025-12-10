import type { AgriculturalSupply } from "@/src/types/wiki";

/**
 * Agricultural Supplies Database (Vật tư Nông nghiệp)
 * Fertilizers, pesticides, and growth regulators for durian farming
 * Reference: Chi cục BVTV Đắk Lắk, nhà phân phối nông nghiệp
 */

export const agriculturalSupplies: AgriculturalSupply[] = [
  // ================================================================
  // PHÂN HỮU CƠ (ORGANIC FERTILIZERS)
  // ================================================================
  {
    id: "fish-emulsion",
    name: "Đạm cá thủy phân",
    brand: "Đạm Cá Việt, Bio-Fish",
    category: "OrganicFertilizer",
    categoryVi: "Phân hữu cơ",
    activeIngredients: [
      { name: "Đạm hữu cơ (N)", concentration: "4-5%" },
      { name: "Lân hữu cơ (P₂O₅)", concentration: "1-2%" },
      { name: "Kali hữu cơ (K₂O)", concentration: "1-2%" },
      { name: "Amino Acid", concentration: "15-20%" },
      { name: "Axit Humic", concentration: "5%" },
    ],
    usage: {
      method: "Pha loãng tưới gốc hoặc phun lá",
      dosage: "Tưới gốc: 50-100ml/20 lít nước | Phun lá: 20-30ml/10 lít",
      dilution: "1:200 đến 1:500",
      frequency: "2-3 tuần/lần",
      timing: "Sáng sớm hoặc chiều mát",
      preHarvestInterval: "Không yêu cầu (hữu cơ)",
    },
    safety: {
      toxicityLevel: "Safe",
      whoClassification: "Không phân loại (hữu cơ)",
      precautions: [
        "Bảo quản nơi thoáng mát, tránh ánh nắng trực tiếp",
        "Đậy kín sau khi sử dụng để tránh mùi",
        "Có thể có mùi tanh tự nhiên",
      ],
    },
    formulation: "Dung dịch đậm đặc",
    packagingSizes: ["1 lít", "5 lít", "20 lít", "200 lít"],
    priceRange: "80.000 - 120.000đ/lít",
    images: ["/images/supplies/fish-emulsion.jpg"],
    slug: "dam-ca-thuy-phan",
  },
  {
    id: "organic-imported",
    name: "Phân hữu cơ nhập khẩu (Phân nở)",
    brand: "Organic Gold, Wehgrow, Down To Earth",
    category: "OrganicFertilizer",
    categoryVi: "Phân hữu cơ",
    activeIngredients: [
      { name: "Chất hữu cơ", concentration: ">50%" },
      { name: "Axit Humic + Fulvic", concentration: "10-15%" },
      { name: "Vi sinh vật có lợi", concentration: ">10⁶ CFU/g" },
      { name: "Trung vi lượng (Ca, Mg, S, Fe, Zn, B)" },
    ],
    usage: {
      method: "Bón gốc, trộn với đất hoặc phủ mặt",
      dosage: "10-20kg/gốc/năm (chia 3-4 lần)",
      frequency: "3-4 tháng/lần",
      timing: "Đầu mùa mưa và sau thu hoạch",
    },
    safety: {
      toxicityLevel: "Safe",
      whoClassification: "Không phân loại (hữu cơ)",
      precautions: [
        "Bảo quản nơi khô ráo, thoáng mát",
        "Tránh để ngập nước trong kho",
      ],
    },
    formulation: "Dạng viên nén hoặc bột",
    packagingSizes: ["5kg", "25kg", "50kg"],
    priceRange: "15.000 - 25.000đ/kg",
    images: ["/images/supplies/organic-fertilizer.jpg"],
    slug: "phan-huu-co-nhap-khau",
  },

  // ================================================================
  // PHÂN VÔ CƠ (INORGANIC FERTILIZERS)
  // ================================================================
  {
    id: "npk-20-20-15",
    name: "NPK 20-20-15 + TE",
    brand: "Đầu Trâu, Việt Nhật, Bình Điền",
    category: "InorganicFertilizer",
    categoryVi: "Phân vô cơ",
    npkRatio: "20-20-15",
    activeIngredients: [
      { name: "Đạm tổng số (N)", concentration: "20%" },
      { name: "Lân hữu hiệu (P₂O₅)", concentration: "20%" },
      { name: "Kali hữu hiệu (K₂O)", concentration: "15%" },
      { name: "Trung vi lượng (TE)", concentration: "Ca, Mg, S, Fe, Zn, B, Cu, Mn" },
    ],
    usage: {
      method: "Rải đều quanh tán, tưới nước sau bón",
      dosage: "1-3kg/gốc/lần (tùy tuổi cây và giai đoạn)",
      frequency: "Mỗi 1-2 tháng",
      timing: "Sau mưa hoặc tưới nước trước khi bón",
    },
    safety: {
      toxicityLevel: "IV",
      whoClassification: "Nhóm IV - Ít độc",
      precautions: [
        "Bảo quản nơi khô ráo, tránh ẩm",
        "Tránh bón quá gần gốc cây",
        "Đeo găng tay khi bón phân",
      ],
    },
    formulation: "Dạng hạt (Granular)",
    packagingSizes: ["1kg", "5kg", "25kg", "50kg"],
    priceRange: "18.000 - 25.000đ/kg",
    images: ["/images/supplies/npk-20-20-15.jpg"],
    slug: "npk-20-20-15-te",
  },
  {
    id: "potassium-sulphate",
    name: "Kali Sunphat (K₂SO₄)",
    brand: "SOP, Potash Corp, Migao",
    category: "InorganicFertilizer",
    categoryVi: "Phân vô cơ",
    npkRatio: "0-0-50",
    activeIngredients: [
      { name: "Kali hữu hiệu (K₂O)", concentration: "50-52%" },
      { name: "Lưu huỳnh (S)", concentration: "17-18%" },
    ],
    usage: {
      method: "Rải quanh tán hoặc hòa nước tưới gốc",
      dosage: "1-2kg/gốc/lần",
      frequency: "2-3 lần trong giai đoạn nuôi trái",
      timing: "Từ tháng thứ 2 sau đậu trái đến trước thu hoạch 3 tuần",
    },
    safety: {
      toxicityLevel: "IV",
      whoClassification: "Nhóm IV - Ít độc",
      precautions: [
        "Bảo quản nơi khô ráo",
        "Tránh tiếp xúc với da và mắt",
        "Không trộn với phân urê hoặc vôi",
      ],
    },
    formulation: "Dạng hạt hoặc bột",
    packagingSizes: ["1kg", "5kg", "25kg", "50kg"],
    priceRange: "20.000 - 28.000đ/kg",
    images: ["/images/supplies/potassium-sulphate.jpg"],
    slug: "kali-sunphat-k2so4",
  },

  // ================================================================
  // THUỐC KÍCH THÍCH / ĐIỀU HÒA SINH TRƯỞNG
  // ================================================================
  {
    id: "paclobutrazol",
    name: "Paclobutrazol (PBZ)",
    brand: "Bonzi 25SC, Cultar 250EC, Tilt 250EC",
    category: "Stimulant",
    categoryVi: "Kích thích tố",
    activeIngredients: [
      { 
        name: "Paclobutrazol", 
        concentration: "250g/L",
        modeOfAction: "Ức chế sinh tổng hợp gibberellin, giúp cây tích lũy dinh dưỡng và phân hóa mầm hoa",
      },
    ],
    targets: ["General"],
    usage: {
      method: "Hòa nước tưới đều quanh gốc (cách thân 1-1.5m)",
      dosage: "5-10g hoạt chất/m đường kính tán (ví dụ: cây tán 6m cần 30-60g a.i.)",
      dilution: "50-100ml sản phẩm/10 lít nước (tùy nồng độ)",
      frequency: "1 lần/năm trước khi xiết nước tạo hoa",
      timing: "Khi lá đợt cuối đã thuần thục (bánh tẻ)",
      preHarvestInterval: "Áp dụng trước thu hoạch ít nhất 4-5 tháng",
    },
    safety: {
      toxicityLevel: "III",
      whoClassification: "Nhóm III - Độc trung bình",
      precautions: [
        "Đeo khẩu trang, găng tay, kính bảo hộ khi pha chế và sử dụng",
        "Không tưới quá liều gây ngộ độc cây, ra hoa quá mức",
        "Tránh tưới khi đất quá khô hoặc quá ướt",
        "Bảo quản xa tầm tay trẻ em",
      ],
      restrictions: [
        "Cấm sử dụng trên cây dưới 3 năm tuổi",
        "Không dùng liên tục nhiều năm cùng liều lượng (tăng dần)",
      ],
      firstAid: "Nếu nuốt phải: uống nhiều nước, gây nôn và đưa đến cơ sở y tế",
    },
    formulation: "SC (Huyền phù đậm đặc), EC (Nhũ dầu)",
    packagingSizes: ["100ml", "250ml", "500ml", "1 lít"],
    priceRange: "250.000 - 400.000đ/lít",
    registrationNumber: "VN-BVTV-xxxx",
    images: ["/images/supplies/paclobutrazol.jpg"],
    slug: "paclobutrazol-pbz",
  },

  // ================================================================
  // THUỐC TRỪ NẤM (FUNGICIDES)
  // ================================================================
  {
    id: "mancozeb",
    name: "Mancozeb 80WP",
    brand: "Manozeb 80WP, Dithane M-45, Penncozeb",
    category: "Fungicide",
    categoryVi: "Thuốc trừ nấm",
    activeIngredients: [
      { 
        name: "Mancozeb", 
        concentration: "80%",
        modeOfAction: "Tiếp xúc, ức chế enzyme chứa nhóm -SH của nấm, phổ rộng",
      },
    ],
    targets: ["Fungus"],
    treatedDiseaseIds: ["anthracnose", "phytophthora", "rhizoctonia"],
    usage: {
      method: "Hòa nước phun đều lên lá, thân, cành",
      dosage: "30-40g/10 lít nước (bình 16-20 lít)",
      frequency: "Phun 10-14 ngày/lần trong mùa mưa",
      timing: "Phun phòng trước khi bệnh xuất hiện hoặc ngay khi phát hiện",
      preHarvestInterval: "7 ngày",
    },
    safety: {
      toxicityLevel: "IV",
      whoClassification: "Nhóm IV - Ít độc (U - Unlikely to cause acute hazard)",
      precautions: [
        "Đeo khẩu trang, găng tay khi phun",
        "Tránh phun khi có gió mạnh",
        "Không phun gần nguồn nước",
        "Rửa tay sạch sau khi sử dụng",
      ],
      firstAid: "Rửa bằng nhiều nước nếu dính mắt hoặc da. Nếu nuốt phải, uống nước và đưa đến bác sĩ",
    },
    formulation: "WP (Bột thấm nước)",
    packagingSizes: ["100g", "250g", "500g", "1kg"],
    priceRange: "60.000 - 90.000đ/kg",
    registrationNumber: "VN-BVTV-xxxx",
    images: ["/images/supplies/mancozeb.jpg"],
    slug: "mancozeb-80wp",
  },

  // ================================================================
  // THUỐC TRỪ SÂU (INSECTICIDES)
  // ================================================================
  {
    id: "abamectin",
    name: "Abamectin 1.8EC",
    brand: "Abatin 1.8EC, Vertimec 1.8EC, Plutel",
    category: "Insecticide",
    categoryVi: "Thuốc trừ sâu",
    activeIngredients: [
      { 
        name: "Abamectin", 
        concentration: "18g/L (1.8%)",
        modeOfAction: "Tiếp xúc và vị độc, ức chế dẫn truyền thần kinh (kênh Clo), gây tê liệt và chết",
      },
    ],
    targets: ["Insect", "Mite"],
    treatedDiseaseIds: ["red-spider-mite", "mealybugs"],
    usage: {
      method: "Hòa nước phun đều, đặc biệt mặt dưới lá",
      dosage: "5-10ml/10 lít nước",
      frequency: "2 lần, cách nhau 5-7 ngày",
      timing: "Phun sáng sớm hoặc chiều mát, khi có sâu",
      preHarvestInterval: "14 ngày",
    },
    safety: {
      toxicityLevel: "II",
      whoClassification: "Nhóm II - Độc (Moderately hazardous)",
      precautions: [
        "Thuốc RẤT ĐỘC với cá và sinh vật thủy sinh - không phun gần ao hồ",
        "Đeo đầy đủ bảo hộ lao động khi phun",
        "Không ăn uống, hút thuốc khi đang phun",
        "Tắm rửa thay quần áo ngay sau khi phun",
        "Cách ly người và gia súc khỏi khu vực phun 48 giờ",
      ],
      restrictions: [
        "Không phun quá 3 lần liên tiếp để tránh kháng thuốc",
        "Không trộn với thuốc có tính kiềm",
      ],
      firstAid: "Nếu nuốt phải: KHÔNG gây nôn, đưa ngay đến cơ sở y tế. Thuốc giải: không có, điều trị triệu chứng",
    },
    formulation: "EC (Nhũ dầu)",
    packagingSizes: ["10ml", "50ml", "100ml", "250ml", "1 lít"],
    priceRange: "80.000 - 150.000đ/100ml",
    registrationNumber: "VN-BVTV-xxxx",
    images: ["/images/supplies/abamectin.jpg"],
    slug: "abamectin-18ec",
  },
];

/** Get supply by ID */
export const getSupplyById = (id: string): AgriculturalSupply | undefined => {
  return agriculturalSupplies.find((supply) => supply.id === id);
};

/** Get supply by slug */
export const getSupplyBySlug = (slug: string): AgriculturalSupply | undefined => {
  return agriculturalSupplies.find((supply) => supply.slug === slug);
};

/** Get supplies by category */
export const getSuppliesByCategory = (category: AgriculturalSupply["category"]): AgriculturalSupply[] => {
  return agriculturalSupplies.filter((supply) => supply.category === category);
};

/** Get fertilizers only */
export const getFertilizers = (): AgriculturalSupply[] => {
  return agriculturalSupplies.filter((supply) => 
    supply.category === "OrganicFertilizer" || 
    supply.category === "InorganicFertilizer"
  );
};

/** Get pesticides/chemicals only */
export const getChemicals = (): AgriculturalSupply[] => {
  return agriculturalSupplies.filter((supply) => 
    supply.category === "Fungicide" || 
    supply.category === "Insecticide" ||
    supply.category === "Stimulant"
  );
};

/** Get supplies by toxicity level */
export const getSuppliesByToxicity = (level: AgriculturalSupply["safety"]["toxicityLevel"]): AgriculturalSupply[] => {
  return agriculturalSupplies.filter((supply) => supply.safety.toxicityLevel === level);
};

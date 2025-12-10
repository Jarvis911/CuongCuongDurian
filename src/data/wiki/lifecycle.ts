import type { GrowthStage, FertilizerRequirement, GrowthStageTask } from "@/src/types/wiki";

/**
 * Durian Growth Lifecycle Database (Quy trình chăm sóc Sầu Riêng)
 * Complete lifecycle from planting to harvest for Vietnam (Đắk Lắk region)
 * Reference: Viện Khoa học Kỹ thuật Nông Lâm nghiệp Tây Nguyên (WASI)
 */

export const durianLifecycle: GrowthStage[] = [
  // ================================================================
  // PHASE 1: GIAI ĐOẠN KIẾN THIẾT CƠ BẢN (Years 1-3)
  // ================================================================
  {
    id: "establishment",
    stageName: "Giai đoạn Kiến thiết cơ bản",
    stageNameEn: "Establishment Phase",
    category: "Establishment",
    duration: "Năm 1 - Năm 3 (36 tháng)",
    order: 1,
    description: `Giai đoạn kiến thiết là nền tảng quyết định năng suất và tuổi thọ của vườn sầu riêng. Mục tiêu chính là phát triển bộ rễ khỏe mạnh, tạo tán cây cân đối, và chuẩn bị cây sẵn sàng cho giai đoạn kinh doanh từ năm thứ 4.

**Mục tiêu chính:**
- Phát triển hệ rễ sâu và rộng
- Tạo tán cây cân đối, thông thoáng
- Xây dựng sức đề kháng cho cây
- Phòng ngừa bệnh gốc rễ (Phytophthora)`,
    waterNeeds: {
      level: "High",
      description: "Tưới đủ ẩm thường xuyên, đặc biệt trong mùa khô. Cây con cần được duy trì độ ẩm đất 60-70%. Sử dụng hệ thống tưới nhỏ giọt hoặc tưới phun mưa 2-3 ngày/lần trong mùa khô.",
      frequency: "2-3 ngày/lần (mùa khô), theo dõi độ ẩm đất (mùa mưa)",
    },
    fertilizerNeeds: [
      {
        type: "Organic",
        name: "Phân hữu cơ hoai mục (gà, bò, dơi)",
        dosage: "20-30kg/gốc/năm (chia 3-4 lần)",
        frequency: "3-4 tháng/lần",
        method: "Đào rãnh xung quanh tán, lấp đất",
      },
      {
        type: "Inorganic",
        name: "NPK 20-20-15 + TE",
        dosage: "0.5-1kg/gốc/lần (tăng dần theo tuổi)",
        frequency: "Mỗi 2 tháng",
        method: "Bón rải đều quanh tán, tưới nước sau bón",
      },
      {
        type: "Inorganic",
        name: "Urê (46-0-0) hoặc DAP (18-46-0)",
        dosage: "100-200g/gốc/lần",
        frequency: "Mỗi tháng (6 tháng đầu)",
        method: "Hòa nước tưới hoặc rải quanh gốc",
      },
      {
        type: "Foliar",
        name: "Phân bón lá Amino Acid + Humic",
        dosage: "3-5ml/lít nước",
        frequency: "2 tuần/lần",
        method: "Phun qua lá, phun sáng sớm hoặc chiều mát",
      },
    ],
    commonRisks: [
      {
        diseaseId: "phytophthora",
        riskLevel: "High",
        reason: "Cây con dễ bị nhiễm khi đất quá ẩm hoặc thoát nước kém",
      },
      {
        diseaseId: "rhizoctonia",
        riskLevel: "Medium",
        reason: "Ngọn non mềm dễ bị tấn công khi thời tiết nóng ẩm",
      },
      {
        diseaseId: "mealybugs",
        riskLevel: "Low",
        reason: "Rệp sáp có thể tấn công lá non, đọt mới",
      },
    ],
    tasks: [
      {
        id: "task-e1",
        name: "Làm bồn giữ nước và thoát nước",
        description: "Đắp bồn xung quanh gốc cao 30-50cm, đường kính 1.5-2m. Đào rãnh thoát nước giữa các hàng cây để tránh ngập úng.",
        priority: "Required",
        timing: "Ngay sau trồng",
        toolsRequired: ["Cuốc", "Xẻng", "Xe rùa"],
      },
      {
        id: "task-e2",
        name: "Che nắng cho cây con",
        description: "Sử dụng lưới che nắng 50-70% hoặc trồng cây che bóng tạm thời (chuối, đu đủ). Giảm dần độ che khi cây lớn.",
        priority: "Required",
        timing: "Năm 1-2",
        toolsRequired: ["Lưới che nắng", "Cọc tre/gỗ"],
      },
      {
        id: "task-e3",
        name: "Tỉa cành tạo tán",
        description: `Hình thành tán cây theo kiểu "ly rượu" hoặc "3 cành chính":
- Giữ 3-4 cành chính cách mặt đất 60-80cm
- Loại bỏ cành mọc thẳng đứng, cành vượt
- Tỉa cành trong tán để thông thoáng`,
        priority: "Required",
        timing: "Từ tháng thứ 6, mỗi 3-4 tháng",
        toolsRequired: ["Kéo cắt cành", "Cưa tay", "Sơn bảo vệ vết cắt"],
      },
      {
        id: "task-e4",
        name: "Phun phòng Phytophthora",
        description: "Phun Phosphonate (Agri-Fos) hoặc quét vôi + đồng lên gốc thân. Tưới Trichoderma định kỳ để phòng nấm gốc rễ.",
        priority: "Required",
        timing: "Mỗi 2-3 tháng, đặc biệt đầu và cuối mùa mưa",
        toolsRequired: ["Bình phun", "Cọ quét"],
      },
      {
        id: "task-e5",
        name: "Làm cỏ và tủ gốc",
        description: "Làm sạch cỏ dại quanh gốc đường kính 1m. Tủ gốc bằng rơm rạ, lá khô hoặc bạt nhựa để giữ ẩm và hạn chế cỏ.",
        priority: "Recommended",
        timing: "Thường xuyên",
        toolsRequired: ["Dao phát", "Cuốc", "Rơm rạ"],
      },
    ],
    successIndicators: [
      "Cây cao 2-3m sau 3 năm",
      "Tán cây rộng 3-4m, cân đối",
      "Thân cây đường kính >15cm ở gốc",
      "Không có triệu chứng bệnh gốc rễ",
      "Bộ lá xanh tốt, không vàng úa",
    ],
    images: ["/images/lifecycle/establishment.jpg"],
    slug: "giai-doan-kien-thiet",
  },

  // ================================================================
  // PHASE 2: GIAI ĐOẠN KINH DOANH (Year 4+)
  // ================================================================

  // Stage 2.1: Phục hồi sau thu hoạch
  {
    id: "post-harvest",
    stageName: "Phục hồi sau thu hoạch",
    stageNameEn: "Post-Harvest Recovery",
    category: "PostHarvest",
    duration: "30-45 ngày (sau thu hoạch)",
    order: 2,
    description: `Giai đoạn phục hồi là thời điểm quan trọng để cây lấy lại sức sau mùa nuôi trái. Cần bổ sung dinh dưỡng cân đối, tỉa cành vệ sinh, và chuẩn bị cho chu kỳ ra hoa tiếp theo.

**Mục tiêu:**
- Phục hồi sức khỏe cây sau khi mất nhiều năng lượng nuôi trái
- Kích thích ra đọt mới, tích lũy dinh dưỡng
- Phòng trừ sâu bệnh hại trên lá, cành
- Chuẩn bị nền tảng cho chu kỳ ra hoa`,
    waterNeeds: {
      level: "Medium",
      description: "Tưới vừa phải để kích thích ra đọt mới. Không để cây khô hạn nhưng cũng không quá ẩm.",
      frequency: "3-4 ngày/lần tùy theo thời tiết",
    },
    fertilizerNeeds: [
      {
        type: "Organic",
        name: "Phân hữu cơ hoai mục + Trichoderma",
        dosage: "30-50kg/gốc (cây trưởng thành)",
        frequency: "1 lần ngay sau thu hoạch",
        method: "Đào rãnh quanh tán, lấp đất",
      },
      {
        type: "Inorganic",
        name: "NPK 20-20-15 hoặc 16-16-8",
        dosage: "2-3kg/gốc",
        frequency: "Chia 2 lần, cách nhau 15 ngày",
        method: "Rải đều quanh tán, tưới nước",
      },
      {
        type: "Foliar",
        name: "Phân bón lá cao đạm (30-10-10)",
        dosage: "3-5ml/lít",
        frequency: "Mỗi 7-10 ngày",
        method: "Phun qua lá khi đọt nhú",
      },
    ],
    commonRisks: [
      {
        diseaseId: "anthracnose",
        riskLevel: "Medium",
        reason: "Lá non dễ bị nấm thán thư tấn công",
      },
      {
        diseaseId: "rhizoctonia",
        riskLevel: "Medium",
        reason: "Đọt non mềm yếu, dễ nhiễm bệnh",
      },
    ],
    tasks: [
      {
        id: "task-ph1",
        name: "Tỉa cành vệ sinh vườn",
        description: "Cắt bỏ cành sâu bệnh, cành khô, cành trong tán không hiệu quả. Thu gom và tiêu hủy tàn dư thực vật.",
        priority: "Required",
        timing: "Ngay sau thu hoạch xong",
        toolsRequired: ["Cưa cành", "Kéo cắt", "Sơn bảo vệ"],
      },
      {
        id: "task-ph2",
        name: "Bón phân phục hồi",
        description: "Bón phân hữu cơ + vô cơ cân đối để cây phục hồi nhanh và ra đọt mới khỏe.",
        priority: "Required",
        timing: "5-7 ngày sau thu hoạch",
      },
      {
        id: "task-ph3",
        name: "Phun phòng trừ sâu bệnh",
        description: "Phun thuốc trừ nấm (Mancozeb, Propineb) và côn trùng (nếu có) để bảo vệ đọt non.",
        priority: "Recommended",
        timing: "Khi đọt mới nhú",
      },
    ],
    successIndicators: [
      "Cây ra 2-3 đợt đọt mới trong 30-45 ngày",
      "Lá mới xanh tốt, không bị sâu bệnh",
      "Cây có vẻ sung sức, vỏ căng bóng",
    ],
    slug: "phuc-hoi-sau-thu-hoach",
  },

  // Stage 2.2: Tạo mầm hoa (Flower Induction)
  {
    id: "flower-induction",
    stageName: "Tạo mầm hoa (Xiết nước & Xử lý ra hoa)",
    stageNameEn: "Flower Induction",
    category: "PreFlowering",
    duration: "21-30 ngày",
    order: 3,
    description: `Đây là giai đoạn quyết định sản lượng, cần tạo điều kiện stress nước và sử dụng chất điều hòa sinh trưởng để kích thích cây phân hóa mầm hoa.

**Điều kiện cần thiết:**
- Cây đã có 2-3 đợt lá mới thuần thục (lá bánh tẻ)
- Thời tiết thuận lợi: không mưa liên tục
- Cây khỏe mạnh, không bị sâu bệnh

**Nguyên lý:**
Stress nước + Paclobutrazol → Giảm Gibberellin → Tích lũy Cytokinin → Phân hóa mầm hoa`,
    waterNeeds: {
      level: "Restricted",
      description: "XIẾT NƯỚC HOÀN TOÀN trong 14-21 ngày. Cây cần đạt mức stress vừa phải: lá hơi héo vào buổi trưa nhưng phục hồi buổi chiều. Ngừng tưới và che bạt gốc nếu có mưa.",
      frequency: "Ngừng tưới hoàn toàn (ngoại trừ phun lá thuốc)",
    },
    fertilizerNeeds: [
      {
        type: "Inorganic",
        name: "MKP (0-52-34) hoặc KNO3",
        dosage: "200-300g/gốc pha với nước tưới gốc",
        frequency: "1 lần trước khi xiết nước",
        method: "Hòa tan tưới quanh gốc",
      },
      {
        type: "Stimulant",
        name: "Paclobutrazol (Bonzi, Cultar)",
        dosage: "5-10g a.i./m đường kính tán",
        frequency: "1 lần duy nhất",
        method: "Hòa tan tưới đều quanh gốc (1-1.5m từ gốc)",
      },
      {
        type: "Foliar",
        name: "Thiourea 0.5% hoặc KNO3 2%",
        dosage: "50g Thiourea/10 lít hoặc 200g KNO3/10 lít",
        frequency: "2-3 lần, cách nhau 5-7 ngày",
        method: "Phun ướt đẫm toàn bộ tán lá",
      },
    ],
    commonRisks: [
      {
        diseaseId: "red-spider-mite",
        riskLevel: "High",
        reason: "Xiết nước tạo điều kiện khô nóng, nhện đỏ phát triển mạnh",
      },
    ],
    tasks: [
      {
        id: "task-fi1",
        name: "Bón MKP tích lũy trước xiết",
        description: "Bón MKP hoặc phân Kali cao (0-0-50) để cây tích lũy dinh dưỡng trước khi ngừng tưới.",
        priority: "Required",
        timing: "3-5 ngày trước khi xiết nước",
      },
      {
        id: "task-fi2",
        name: "Tưới Paclobutrazol",
        description: "Pha Paclobutrazol theo liều khuyến cáo, tưới đều quanh gốc cách thân 1-1.5m. Tưới khi đất còn ẩm.",
        priority: "Required",
        timing: "Khi lá đợt cuối đã thuần thục",
        toolsRequired: ["Bình tưới", "Que đo pH (nếu có)"],
      },
      {
        id: "task-fi3",
        name: "Xiết nước",
        description: "Ngừng tưới hoàn toàn. Che bạt gốc cây nếu có mưa. Theo dõi độ héo lá hàng ngày.",
        priority: "Required",
        timing: "14-21 ngày",
      },
      {
        id: "task-fi4",
        name: "Phun kích hoa (Breaking)",
        description: "Khi lá đã héo đủ mức, phun Thiourea hoặc KNO3 để phá vỡ trạng thái ngủ và kích thích mầm hoa.",
        priority: "Required",
        timing: "Sau 14-21 ngày xiết nước",
      },
      {
        id: "task-fi5",
        name: "Tưới trở lại (Flush)",
        description: "Tưới nước lại ngay sau khi phun thuốc kích hoa. Tưới đẫm 2-3 ngày liên tiếp.",
        priority: "Required",
        timing: "Ngay sau phun kích hoa",
      },
    ],
    successIndicators: [
      "Mầm hoa xuất hiện sau 10-15 ngày tưới trở lại",
      "Tỷ lệ cành ra hoa >70%",
      "Mầm hoa khỏe, không bị thui",
    ],
    images: ["/images/lifecycle/flower-induction.jpg"],
    slug: "tao-mam-hoa-xiet-nuoc",
  },

  // Stage 2.3: Xổ nhụy & Đậu trái
  {
    id: "flowering-setting",
    stageName: "Xổ nhụy & Đậu trái",
    stageNameEn: "Flowering & Fruit Setting",
    category: "Flowering",
    duration: "15-25 ngày",
    order: 4,
    description: `Giai đoạn ra hoa và đậu trái là thời điểm nhạy cảm nhất. Hoa sầu riêng nở vào buổi tối, thụ phấn nhờ dơi và côn trùng. Cần quản lý tốt dinh dưỡng và nước để đạt tỷ lệ đậu cao.

**Đặc điểm sinh lý:**
- Hoa nở 16h-20h, thụ phấn trong đêm
- Nhụy chín trước nhị 1-2 giờ
- Mỗi chùm hoa 20-30 bông, chỉ nên giữ 1-3 trái/chùm`,
    waterNeeds: {
      level: "Medium",
      description: "Tưới vừa phải, đều đặn. Tránh để đất quá ẩm hoặc quá khô gây rụng hoa.",
      frequency: "2-3 ngày/lần, theo dõi độ ẩm đất",
    },
    fertilizerNeeds: [
      {
        type: "Inorganic",
        name: "NPK 15-30-15 hoặc 10-50-10",
        dosage: "1-2kg/gốc",
        frequency: "1 lần khi hoa nhú",
        method: "Rải quanh tán, tưới nước",
      },
      {
        type: "Foliar",
        name: "Canxi Boron (CaB)",
        dosage: "3-5ml/lít",
        frequency: "2-3 lần trong giai đoạn hoa",
        method: "Phun qua lá và hoa, tránh phun giữa trưa",
      },
      {
        type: "Foliar",
        name: "GA3 (Gibberellic Acid) nồng độ thấp",
        dosage: "10-20ppm (1-2g/100 lít)",
        frequency: "1-2 lần khi hoa mới nở",
        method: "Phun nhẹ lên hoa",
      },
    ],
    commonRisks: [
      {
        diseaseId: "anthracnose",
        riskLevel: "High",
        reason: "Nấm thán thư tấn công hoa và trái non, gây rụng hàng loạt",
      },
      {
        diseaseId: "mealybugs",
        riskLevel: "Medium",
        reason: "Rệp sáp bám trên cuống hoa, hút nhựa gây rụng",
      },
    ],
    tasks: [
      {
        id: "task-fs1",
        name: "Tỉa hoa thưa",
        description: "Tỉa bớt chùm hoa trên cành yếu, trong tán. Mỗi cành chính giữ 10-15 chùm hoa khỏe.",
        priority: "Recommended",
        timing: "Khi hoa mới nhú rõ",
      },
      {
        id: "task-fs2",
        name: "Phun Canxi Boron",
        description: "Bổ sung Canxi và Boron giúp hoa thụ phấn tốt, tăng tỷ lệ đậu trái.",
        priority: "Required",
        timing: "Trước và sau khi hoa nở",
      },
      {
        id: "task-fs3",
        name: "Thụ phấn bổ sung (nếu cần)",
        description: "Nếu thụ phấn tự nhiên kém, có thể thụ phấn bằng tay vào lúc 18h-20h.",
        priority: "Optional",
        timing: "Tối ngày hoa nở",
      },
      {
        id: "task-fs4",
        name: "Phun phòng nấm bệnh",
        description: "Phun thuốc trừ nấm Mancozeb hoặc Propineb bảo vệ hoa và trái non.",
        priority: "Required",
        timing: "Trước và sau đậu trái",
      },
      {
        id: "task-fs5",
        name: "Tỉa trái lần 1",
        description: "Sau đậu trái 2-3 tuần, tỉa giữ 1-2 trái/chùm. Loại trái dị dạng, trái quá nhỏ.",
        priority: "Required",
        timing: "Trái đạt kích thước bằng quả chanh",
      },
    ],
    successIndicators: [
      "Tỷ lệ đậu trái >50% số chùm hoa",
      "Trái non phát triển đều, không dị dạng",
      "Không có triệu chứng rụng trái sinh lý",
    ],
    slug: "xo-nhuy-dau-trai",
  },

  // Stage 2.4: Nuôi trái (Fruit Filling)
  {
    id: "fruit-development",
    stageName: "Nuôi trái",
    stageNameEn: "Fruit Development & Filling",
    category: "FruitDevelopment",
    duration: "90-120 ngày (tùy giống)",
    order: 5,
    description: `Giai đoạn nuôi trái kéo dài 3-4 tháng, chia thành 3 giai đoạn nhỏ: phát triển kích thước (T1-T2), tích lũy chất khô (T2-T3), và chín sinh lý (2 tuần cuối). Cần bón Kali cao để tăng chất lượng cơm.

**Giai đoạn chi tiết:**
- Tháng 1-2: Trái phát triển kích thước, bón NPK cân đối
- Tháng 2-3: Tích lũy chất khô, tăng Kali
- 2 tuần cuối: Ngừng bón, giảm tưới để cơm ngọt, ít nước`,
    waterNeeds: {
      level: "High",
      description: "Tưới đầy đủ trong tháng 1-3 để trái phát triển. Giảm tưới 2 tuần trước thu hoạch để tăng độ ngọt.",
      frequency: "2-3 ngày/lần, giảm còn 5-7 ngày/lần giai đoạn cuối",
    },
    fertilizerNeeds: [
      {
        type: "Inorganic",
        name: "NPK 15-15-15 (giai đoạn đầu)",
        dosage: "2-3kg/gốc",
        frequency: "2-3 lần trong tháng 1-2",
        method: "Rải quanh tán, tưới nước",
      },
      {
        type: "Inorganic",
        name: "NPK 12-11-18 hoặc 13-13-21 (giai đoạn giữa-cuối)",
        dosage: "2-4kg/gốc",
        frequency: "2-3 lần trong tháng 2-3",
        method: "Rải quanh tán, tưới nước",
      },
      {
        type: "Inorganic",
        name: "Kali Sulphate (K2SO4 0-0-50)",
        dosage: "1-2kg/gốc",
        frequency: "2 lần trong tháng 3",
        method: "Rải quanh tán hoặc hòa nước tưới",
      },
      {
        type: "Foliar",
        name: "Phân bón lá Kali cao + Canxi",
        dosage: "5ml/lít",
        frequency: "2 tuần/lần",
        method: "Phun qua lá và trái",
      },
    ],
    commonRisks: [
      {
        diseaseId: "phytophthora",
        riskLevel: "Medium",
        reason: "Nấm Phytophthora có thể tấn công trái, gây thối cuống",
      },
      {
        diseaseId: "stem-fruit-borer",
        riskLevel: "High",
        reason: "Sâu đục quả xâm nhập từ cuống hoặc kẽ gai",
      },
      {
        diseaseId: "mealybugs",
        riskLevel: "High",
        reason: "Rệp sáp tấn công cuống trái, kẽ gai",
      },
    ],
    tasks: [
      {
        id: "task-fd1",
        name: "Tỉa trái lần 2",
        description: "Khi trái bằng nắm tay, tỉa giữ 1 trái/chùm (cây yếu) hoặc 2 trái/chùm (cây khỏe). Giữ lại trái đẹp, cân đối.",
        priority: "Required",
        timing: "Trái đạt 1-1.5kg",
        toolsRequired: ["Kéo cắt", "Găng tay"],
      },
      {
        id: "task-fd2",
        name: "Bón phân nuôi trái",
        description: "Bón NPK cân đối giai đoạn đầu, tăng dần Kali giai đoạn sau để cơm dày, ngọt.",
        priority: "Required",
        timing: "Theo lịch bón ở trên",
      },
      {
        id: "task-fd3",
        name: "Phun phòng sâu đục quả",
        description: "Phun Emamectin hoặc Cypermethrin bảo vệ trái khỏi sâu đục.",
        priority: "Required",
        timing: "3-4 lần, cách nhau 2-3 tuần",
      },
      {
        id: "task-fd4",
        name: "Chống đỡ cành mang trái",
        description: "Dùng cọc chống hoặc dây treo đỡ các cành mang nhiều trái để tránh gãy cành.",
        priority: "Required",
        timing: "Khi trái đạt 2-3kg",
        toolsRequired: ["Cọc tre/gỗ", "Dây nilông"],
      },
      {
        id: "task-fd5",
        name: "Bao trái (nếu cần)",
        description: "Bao trái bằng túi vải không dệt để bảo vệ khỏi sâu bệnh và cải thiện mẫu mã.",
        priority: "Optional",
        timing: "Khi trái đạt 3-4kg",
      },
      {
        id: "task-fd6",
        name: "Giảm tưới trước thu hoạch",
        description: "Giảm lượng nước tưới 2 tuần trước thu hoạch để tăng độ Brix (độ ngọt) của cơm.",
        priority: "Recommended",
        timing: "2 tuần trước thu hoạch",
      },
    ],
    successIndicators: [
      "Trái đạt trọng lượng chuẩn theo giống (Ri6: 2-3kg, Monthong: 3-5kg)",
      "Vỏ trái không bị sâu bệnh, mẫu mã đẹp",
      "Độ Brix cơm >30% (Ri6), >28% (Monthong)",
      "Tỷ lệ cơm/trái >30%",
    ],
    images: ["/images/lifecycle/fruit-development.jpg"],
    slug: "nuoi-trai",
  },

  // Stage 2.5: Thu hoạch
  {
    id: "harvest",
    stageName: "Thu hoạch",
    stageNameEn: "Harvest",
    category: "Harvest",
    duration: "15-30 ngày (toàn vườn)",
    order: 6,
    description: `Thu hoạch đúng độ chín là yếu tố quyết định chất lượng sầu riêng. Thu sớm trái chưa chín đủ, thu muộn trái nứt cuống, rụng. Cần xác định đúng độ chín sinh lý dựa vào các dấu hiệu bên ngoài.

**Dấu hiệu trái chín:**
- Gai nở căng, khoảng cách gai giãn rộng
- Vỗ nhẹ nghe tiếng "bộp bộp" (không còn đặc)
- Cuống trái hơi mềm, có vết nứt nhỏ quanh cuống
- Mùi thơm đặc trưng tỏa ra từ đuôi trái
- Số ngày sau đậu đạt chuẩn (Ri6: 90-100 ngày, Monthong: 105-120 ngày)`,
    waterNeeds: {
      level: "Low",
      description: "Tưới ít trong giai đoạn thu hoạch. Không tưới 1-2 ngày trước khi hái để trái không bị nứt.",
      frequency: "5-7 ngày/lần hoặc theo thời tiết",
    },
    fertilizerNeeds: [
      {
        type: "Inorganic",
        name: "Không bón phân",
        dosage: "Ngừng bón phân gốc 3-4 tuần trước thu hoạch",
        frequency: "N/A",
        method: "N/A",
      },
    ],
    commonRisks: [
      {
        diseaseId: "phytophthora",
        riskLevel: "Medium",
        reason: "Trái có thể bị thối nếu gặp mưa kéo dài",
      },
    ],
    tasks: [
      {
        id: "task-h1",
        name: "Kiểm tra độ chín",
        description: "Kiểm tra các dấu hiệu chín: gai nở, tiếng bộp, cuống mềm, mùi thơm, ngày tuổi. Đánh dấu trái cần thu.",
        priority: "Required",
        timing: "Hàng ngày trong mùa thu hoạch",
      },
      {
        id: "task-h2",
        name: "Thu hoạch",
        description: `Hái trái vào sáng sớm hoặc chiều mát:
- Dùng móc dài hoặc thang để hái
- Cắt cuống dài 5-10cm
- Đặt trái nhẹ nhàng vào thùng/sọt có lót đệm
- Không để trái rơi xuống đất`,
        priority: "Required",
        timing: "Sáng 6h-9h hoặc chiều 15h-17h",
        toolsRequired: ["Móc hái", "Thang", "Thùng/sọt", "Găng tay"],
      },
      {
        id: "task-h3",
        name: "Phân loại trái",
        description: "Phân loại theo kích thước, chất lượng: Loại 1 (>3kg, đẹp), Loại 2 (2-3kg), Loại 3 (dưới cỡ, khuyết tật).",
        priority: "Required",
        timing: "Ngay sau thu hoạch",
      },
      {
        id: "task-h4",
        name: "Bảo quản tạm",
        description: "Để trái nơi thoáng mát, tránh ánh nắng trực tiếp. Vận chuyển trong ngày để đảm bảo chất lượng.",
        priority: "Required",
        timing: "Ngay sau phân loại",
      },
    ],
    successIndicators: [
      "Trái chín đúng độ, cơm vàng đều",
      "Tỷ lệ trái loại 1 >60%",
      "Không có trái nứt, dập trong quá trình thu",
      "Bảo quản tốt, không bị thối trong 3-5 ngày",
    ],
    images: ["/images/lifecycle/harvest.jpg"],
    slug: "thu-hoach",
  },
];

/** Get growth stage by ID */
export const getStageById = (id: string): GrowthStage | undefined => {
  return durianLifecycle.find((stage) => stage.id === id);
};

/** Get growth stage by slug */
export const getStageBySlug = (slug: string): GrowthStage | undefined => {
  return durianLifecycle.find((stage) => stage.slug === slug);
};

/** Get stages by category */
export const getStagesByCategory = (category: GrowthStage["category"]): GrowthStage[] => {
  return durianLifecycle.filter((stage) => stage.category === category);
};

/** Get production cycle stages (Year 4+, excluding establishment) */
export const getProductionCycleStages = (): GrowthStage[] => {
  return durianLifecycle.filter((stage) => stage.id !== "establishment");
};

/** Get ordered stages */
export const getOrderedStages = (): GrowthStage[] => {
  return [...durianLifecycle].sort((a, b) => a.order - b.order);
};

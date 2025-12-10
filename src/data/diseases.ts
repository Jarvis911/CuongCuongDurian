export interface Disease {
  id: string;
  name: string;
  symptoms: string[];
  solution: string;
  imageUrl: string;
}

export const diseases: Disease[] = [
  {
    id: "rep-sap",
    name: "Rệp Sáp (Mealybug)",
    symptoms: [
      "Xuất hiện lớp bông trắng như sáp bám trên lá, cành, cuống trái",
      "Lá cây chuyển vàng, héo úa và rụng sớm",
      "Cây sinh trưởng kém, còi cọc",
      "Trái bị biến dạng, chất lượng giảm sút",
      "Có thể thấy kiến đen tụ tập quanh vùng bị nhiễm",
    ],
    solution: `**Phòng ngừa:**
- Vệ sinh vườn thường xuyên, cắt tỉa cành già, lá khô
- Tạo thông thoáng cho tán cây, tránh trồng quá dày
- Kiểm tra cây định kỳ, đặc biệt trong mùa khô

**Điều trị sinh học:**
- Phun dầu khoáng SK Enspray 99EC (2-3ml/lít nước)
- Sử dụng thiên địch như bọ rùa, ong ký sinh
- Phun nấm Metarhizium anisopliae để kiểm soát sinh học

**Điều trị hóa học (khi nhiễm nặng):**
- Imidacloprid 100SL: 0.5ml/lít nước
- Thiamethoxam 25WG: 0.3g/lít nước
- Phun 2-3 lần, mỗi lần cách nhau 7-10 ngày`,
    imageUrl: "/images/diseases/rep-sap.jpg",
  },
  {
    id: "nam-phytophthora",
    name: "Nấm Phytophthora (Thối rễ, thối thân)",
    symptoms: [
      "Lá héo rũ từ từ dù đất vẫn ẩm, lá chuyển vàng từ ngọn xuống",
      "Vỏ thân và rễ có vết thối nâu đen, chảy nhựa nâu đỏ",
      "Rễ tơ bị thối mục, có mùi hôi đặc trưng",
      "Cây chết đứng nếu không phát hiện và xử lý kịp thời",
      "Thường xuất hiện sau mùa mưa hoặc vùng đất thoát nước kém",
    ],
    solution: `**Phòng ngừa:**
- Chọn đất trồng thoát nước tốt, đắp mô cao 50-60cm
- Không để nước đọng quanh gốc cây
- Bón phân hữu cơ hoai mục, bổ sung Trichoderma định kỳ
- Tránh gây vết thương cơ giới cho rễ và thân

**Điều trị:**
1. Cạo sạch phần vỏ bị thối, để khô tự nhiên 1-2 ngày
2. Quét thuốc trừ nấm lên vết thương:
   - Fosetyl-Aluminium 80WP (pha đặc quét)
   - Metalaxyl 25WP + Mancozeb 64WP
3. Tưới gốc với Phosphorous acid (3-5ml/lít) mỗi 2 tuần
4. Bổ sung nấm đối kháng Trichoderma vào đất

**Lưu ý:** Cây bị nặng khó phục hồi, nên phòng bệnh là chính`,
    imageUrl: "/images/diseases/nam-phytophthora.jpg",
  },
];

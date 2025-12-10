import type { PestAndDisease } from "@/src/types/wiki";

/**
 * Durian Diseases & Pests Database (Sâu bệnh hại Sầu Riêng)
 * Data specific to Vietnam context, particularly Đắk Lắk region
 * Reference: Trung tâm Khuyến nông Quốc gia, Chi cục BVTV Đắk Lắk
 */

export const durianDiseases: PestAndDisease[] = [
  // ============================================
  // 1. NẤM PHYTOPHTHORA - Bệnh nguy hiểm nhất
  // ============================================
  {
    id: "phytophthora",
    name: "Bệnh xì mủ - Thối rễ (Phytophthora)",
    scientificName: "Phytophthora palmivora",
    type: "Fungus",
    typeVi: "Nấm",
    affectedParts: ["Root", "Bark", "Fruit", "Branch"],
    symptoms: `Bệnh xì mủ do nấm Phytophthora là bệnh nguy hiểm nhất trên sầu riêng, có thể gây chết cây hàng loạt nếu không phát hiện và xử lý kịp thời. Bệnh phát triển mạnh trong điều kiện mưa nhiều, đất thoát nước kém.

**Triệu chứng trên thân và cành:**
- Vỏ cây xuất hiện vết nâu đen, ướt, có mùi hôi đặc trưng
- Nhựa cây chảy ra có màu nâu đỏ hoặc nâu sẫm (xì mủ)
- Vết bệnh lan dần theo chiều dọc thân, có thể bao quanh gốc
- Phần gỗ dưới vỏ chuyển màu nâu, ranh giới rõ với mô khỏe

**Triệu chứng trên rễ:**
- Rễ tơ thối đen, bong tróc lớp vỏ rễ
- Rễ cái có vết nâu, mềm nhũn, có mùi hôi
- Cây héo rũ dù đất vẫn ẩm

**Triệu chứng trên trái:**
- Vết thối nâu đen trên vỏ trái, thường bắt đầu từ cuống
- Vết bệnh lan nhanh trong điều kiện ẩm ướt
- Trái rụng sớm, thối mềm có mùi`,
    symptomsList: [
      "Vỏ thân xuất hiện vết nâu đen, ướt, chảy nhựa màu nâu đỏ",
      "Mùi hôi đặc trưng từ vết bệnh",
      "Rễ tơ thối đen, bong tróc",
      "Cây héo rũ dù đất đủ ẩm",
      "Trái có vết thối nâu đen từ cuống, rụng sớm",
    ],
    prevention: `**Biện pháp canh tác:**
- Chọn đất trồng cao ráo, thoát nước tốt
- Đắp mô cao 50-80cm, không để nước đọng quanh gốc
- Trồng cây chắn gió để giảm độ ẩm
- Không gây vết thương cơ giới cho thân, rễ
- Bón phân hữu cơ hoai mục kết hợp Trichoderma

**Phòng bệnh sinh học:**
- Tưới gốc chế phẩm Trichoderma 3-4 lần/năm
- Bón phân vi sinh vật đối kháng định kỳ
- Duy trì pH đất từ 5.5-6.5

**Kiểm tra định kỳ:**
- Kiểm tra gốc cây mỗi 2 tuần, đặc biệt trong mùa mưa
- Phát hiện sớm xử lý ngay để tránh lây lan`,
    treatment: {
      activeIngredients: [
        "Phosphonate (Agri-Fos 400)",
        "Fosetyl-Aluminium (Aliette 80WG)",
        "Metalaxyl + Mancozeb (Ridomil Gold 68WG)",
        "Potassium Phosphonate",
      ],
      organicMethods: [
        "Trichoderma harzianum (tưới gốc 20-50g/gốc)",
        "Nấm đối kháng Bacillus subtilis",
        "Bột lưu huỳnh + vôi quét vết thương",
      ],
      applicationMethod: `**Điều trị vết bệnh trên thân:**
1. Cạo sạch phần vỏ bị bệnh đến hết vùng nâu, để khô 1-2 ngày
2. Quét thuốc Aliette 80WG pha đặc (50g/lít) hoặc Ridomil Gold
3. Bọc vết thương bằng sáp ong hoặc sơn cây để tránh tái nhiễm

**Xử lý hệ thống:**
- Tưới gốc Agri-Fos 400 (20ml/10 lít nước) mỗi 2-3 tuần
- Tiêm thân với Phosphonate cho cây bệnh nặng
- Phun phòng toàn vườn với Ridomil Gold (50g/20 lít) sau mưa lớn`,
      frequency: "2-3 lần, cách nhau 10-14 ngày",
    },
    severity: "Critical",
    peakSeasons: ["Mùa mưa (tháng 5-10)", "Sau mưa lớn kéo dài"],
    images: [
      "/images/diseases/phytophthora-bark.jpg",
      "/images/diseases/phytophthora-root.jpg",
      "/images/diseases/phytophthora-fruit.jpg",
    ],
    relatedIds: ["rhizoctonia", "anthracnose"],
    slug: "benh-xi-mu-thoi-re-phytophthora",
  },

  // ============================================
  // 2. RỆP SÁP - Côn trùng chích hút phổ biến
  // ============================================
  {
    id: "mealybugs",
    name: "Rệp sáp phấn",
    scientificName: "Planococcus citri, Pseudococcus sp.",
    type: "Insect",
    typeVi: "Côn trùng",
    affectedParts: ["Leaf", "Fruit", "Branch", "Flower"],
    symptoms: `Rệp sáp là côn trùng chích hút phổ biến trên sầu riêng, đặc biệt gây hại nặng trong mùa khô. Rệp tiết ra chất bông sáp trắng đặc trưng và mật ngọt thu hút nấm muội đen.

**Đặc điểm nhận dạng:**
- Rệp trưởng thành hình oval, phủ lớp sáp trắng như bông
- Thường tập trung thành đám ở nách lá, cuống trái, kẽ gai trái
- Di chuyển chậm, bám chặt vào bề mặt

**Triệu chứng gây hại:**
- Lá non vàng, cong queo, sinh trưởng kém
- Đọt non bị teo, chùn lại
- Trái non dị dạng, phát triển không đều
- Xuất hiện nấm muội đen (Capnodium sp.) phủ trên lá, trái
- Thường thấy kiến đen (Formicidae) xuất hiện quanh vùng nhiễm`,
    symptomsList: [
      "Lớp bông sáp trắng bám trên lá, cành, cuống trái",
      "Lá non vàng, cong queo",
      "Nấm muội đen phát triển trên mật rệp",
      "Kiến đen tập trung quanh vùng nhiễm",
      "Trái biến dạng, chất lượng giảm",
    ],
    prevention: `**Biện pháp canh tác:**
- Tỉa cành tạo thông thoáng, giảm ẩm độ tán cây
- Vệ sinh vườn, dọn cỏ dại ký chủ phụ
- Kiểm soát kiến để hạn chế rệp phát tán
- Tưới đủ nước trong mùa khô

**Phòng sinh học:**
- Bảo vệ và nhân thả thiên địch (bọ rùa Cryptolaemus)
- Phun nấm ký sinh Beauveria bassiana định kỳ
- Phun dầu khoáng phòng ngừa (2-3 lần trong mùa khô)`,
    treatment: {
      activeIngredients: [
        "Imidacloprid 100SL (0.5ml/lít)",
        "Thiamethoxam 25WG (0.3g/lít)",
        "Buprofezin 25WP (1g/lít)",
        "Spirotetramat 150OD",
      ],
      organicMethods: [
        "Dầu khoáng SK Enspray 99EC (10-15ml/lít)",
        "Nấm Beauveria bassiana + Metarhizium",
        "Xà phòng kali (5g/lít) rửa trực tiếp",
      ],
      applicationMethod: `**Xử lý nhẹ (phát hiện sớm):**
- Phun dầu khoáng SK Enspray 2-3 lần, cách 5-7 ngày
- Cắt bỏ cành lá nhiễm nặng, tiêu hủy

**Xử lý nặng:**
- Phun Imidacloprid hoặc Thiamethoxam lên vùng nhiễm
- Kết hợp dầu khoáng để tăng hiệu quả
- Diệt kiến bằng mồi bả Fipronil quanh gốc

**Lưu ý:**
- Phun kỹ mặt dưới lá và các kẽ kín
- Ngừng phun trước thu hoạch 14 ngày`,
      frequency: "2-3 lần, cách nhau 7-10 ngày",
    },
    severity: "Medium",
    peakSeasons: ["Mùa khô (tháng 11-4)", "Giai đoạn ra hoa, nuôi trái"],
    images: [
      "/images/diseases/mealybug-fruit.jpg",
      "/images/diseases/mealybug-leaf.jpg",
    ],
    relatedIds: ["red-spider-mite"],
    slug: "rep-sap-phan-mealybugs",
  },

  // ============================================
  // 3. NHỆN ĐỎ - Phát triển mạnh mùa khô
  // ============================================
  {
    id: "red-spider-mite",
    name: "Nhện đỏ",
    scientificName: "Tetranychus urticae, Panonychus citri",
    type: "Insect",
    typeVi: "Côn trùng",
    affectedParts: ["Leaf"],
    symptoms: `Nhện đỏ là đối tượng gây hại nghiêm trọng trong mùa khô nóng. Chúng có kích thước rất nhỏ (0.3-0.5mm), khó quan sát bằng mắt thường, nhưng gây hại nặng do sinh sản nhanh.

**Đặc điểm nhận dạng:**
- Nhện rất nhỏ, màu đỏ hoặc vàng cam
- Thường ở mặt dưới lá, gần gân chính
- Tạo tơ mỏng như mạng nhện khi mật độ cao

**Triệu chứng gây hại:**
- Lá có chấm trắng li ti (vết chích hút) ở mặt dưới
- Lá chuyển vàng đồng, sau đó khô cháy từ mép lá
- Cây mất lá hàng loạt, suy yếu
- Khi nhìn kỹ thấy lớp tơ mỏng ở mặt dưới lá
- Giảm khả năng quang hợp, ảnh hưởng năng suất`,
    symptomsList: [
      "Lá có chấm trắng vàng li ti ở mặt dưới",
      "Lá chuyển màu vàng đồng, cháy mép",
      "Mạng tơ mỏng ở mặt dưới lá (mật độ cao)",
      "Cây rụng lá hàng loạt trong mùa khô",
      "Sinh trưởng chậm, suy yếu",
    ],
    prevention: `**Biện pháp canh tác:**
- Tưới phun mưa định kỳ trong mùa khô để giảm nhiệt độ và tăng ẩm
- Duy trì cỏ dại có lợi trong vườn để tạo sinh cảnh cho thiên địch
- Trồng xen cây che bóng hợp lý
- Không lạm dụng thuốc trừ sâu phổ rộng

**Phòng sinh học:**
- Bảo vệ nhện thiên địch Phytoseiulus persimilis
- Nhân thả bọ rùa, bọ cánh gân ăn nhện`,
    treatment: {
      activeIngredients: [
        "Abamectin 1.8EC (5-8ml/10 lít)",
        "Propargite 73EC (10ml/10 lít)",
        "Fenpyroximate 5EC",
        "Spiromesifen 240SC",
      ],
      organicMethods: [
        "Dầu neem (Azadirachtin) 5ml/lít",
        "Dầu khoáng + lưu huỳnh vôi",
        "Phun nước áp lực cao rửa trôi nhện",
      ],
      applicationMethod: `**Xử lý khi phát hiện:**
- Phun Abamectin kỹ mặt dưới lá, đặc biệt lá non và lá bánh tẻ
- Luân phiên các hoạt chất để tránh kháng thuốc
- Phun 2 lần liên tiếp cách nhau 5-7 ngày để diệt trứng mới nở

**Kết hợp biện pháp vật lý:**
- Tưới phun mưa buổi sáng sớm
- Dầu khoáng giúp bít khí quản nhện

**Lưu ý:**
- Phun khi trời mát, tránh nắng gắt
- Không phun quá 3 lần cùng loại hoạt chất`,
      frequency: "2 lần cách nhau 5-7 ngày",
    },
    severity: "High",
    peakSeasons: ["Mùa khô nóng (tháng 2-5)", "Nhiệt độ > 30°C, ẩm độ thấp"],
    images: [
      "/images/diseases/red-mite-leaf.jpg",
      "/images/diseases/red-mite-damage.jpg",
    ],
    relatedIds: ["mealybugs"],
    slug: "nhen-do-red-spider-mite",
  },

  // ============================================
  // 4. BỆNH THÁN THƯ - Nấm gây chấm lá, khô cành
  // ============================================
  {
    id: "anthracnose",
    name: "Bệnh thán thư",
    scientificName: "Colletotrichum gloeosporioides",
    type: "Fungus",
    typeVi: "Nấm",
    affectedParts: ["Leaf", "Branch", "Fruit", "Flower"],
    symptoms: `Bệnh thán thư do nấm Colletotrichum gây ra, phổ biến trong điều kiện ẩm ướt, mưa nhiều. Bệnh tấn công lá, cành, hoa và trái, gây thiệt hại đáng kể về năng suất.

**Triệu chứng trên lá:**
- Vết bệnh hình tròn hoặc bất định, màu nâu xám
- Tâm vết bệnh nhạt màu, viền nâu đậm rõ rệt
- Vết bệnh lớn dần, liên kết thành mảng khô
- Lá khô từ mép và chóp lá, sau đó rụng

**Triệu chứng trên cành hoa:**
- Hoa bị khô đen, không đậu trái
- Cành hoa bị thối từ ngọn xuống
- Tỷ lệ đậu trái giảm mạnh

**Triệu chứng trên trái:**
- Vết nâu đen trên vỏ trái, lõm xuống
- Xuất hiện bào tử nấm màu hồng cam khi ẩm ướt
- Trái thối, rụng sớm`,
    symptomsList: [
      "Vết bệnh tròn nâu xám có viền nâu đậm trên lá",
      "Lá khô từ mép và chóp, rụng sớm",
      "Hoa khô đen, không đậu trái",
      "Vết lõm nâu đen trên vỏ trái",
      "Bào tử màu hồng cam khi ẩm ướt",
    ],
    prevention: `**Biện pháp canh tác:**
- Tỉa cành tạo thông thoáng, giảm ẩm độ tán cây
- Thu gom lá bệnh, cành khô tiêu hủy
- Bón phân cân đối, tránh thừa đạm
- Thoát nước tốt, không để vườn ngập úng

**Phòng bệnh hóa học:**
- Phun phòng Mancozeb hoặc Propineb trước mùa mưa
- Phun bảo vệ hoa khi bắt đầu nhú bông`,
    treatment: {
      activeIngredients: [
        "Mancozeb 80WP (30-40g/10 lít)",
        "Propineb 70WP (30g/10 lít)",
        "Carbendazim 50SC (10ml/10 lít)",
        "Azoxystrobin 250SC",
        "Difenoconazole 250EC",
      ],
      organicMethods: [
        "Bacillus subtilis (phun phòng)",
        "Trichoderma (phun lá định kỳ)",
        "Bột lưu huỳnh + vôi",
      ],
      applicationMethod: `**Phun phòng định kỳ:**
- Mancozeb hoặc Propineb mỗi 10-14 ngày trong mùa mưa
- Đặc biệt chú ý giai đoạn ra hoa và nuôi trái

**Xử lý khi bệnh xuất hiện:**
- Cắt bỏ lá, cành bệnh nặng tiêu hủy
- Phun Carbendazim hoặc Azoxystrobin
- Luân phiên hoạt chất để tránh kháng thuốc

**Trên trái:**
- Phun Difenoconazole bảo vệ trái từ khi còn non
- Ngừng phun trước thu hoạch theo PAHI`,
      frequency: "10-14 ngày trong mùa mưa",
    },
    severity: "Medium",
    peakSeasons: ["Mùa mưa (tháng 5-10)", "Thời tiết ẩm ướt kéo dài"],
    images: [
      "/images/diseases/anthracnose-leaf.jpg",
      "/images/diseases/anthracnose-fruit.jpg",
    ],
    relatedIds: ["phytophthora", "rhizoctonia"],
    slug: "benh-than-thu-anthracnose",
  },

  // ============================================
  // 5. SÂU ĐỤC THÂN / ĐỤC QUẢ
  // ============================================
  {
    id: "stem-fruit-borer",
    name: "Sâu đục thân, đục quả",
    scientificName: "Batocera rufomaculata, Conogethes punctiferalis",
    type: "Insect",
    typeVi: "Côn trùng",
    affectedParts: ["Bark", "Branch", "Fruit"],
    symptoms: `Có hai loại sâu đục chính: sâu đục thân (xén tóc) gây hại thân cành, và sâu đục quả gây hại trái. Cả hai đều gây thiệt hại nghiêm trọng nếu không được kiểm soát.

**Sâu đục thân (Xén tóc - Batocera rufomaculata):**
- Con trưởng thành là bọ xén tóc màu nâu xám, râu dài
- Đẻ trứng vào kẽ vỏ cây, ấu trùng đục vào thân
- Lỗ đục tròn, có phân mùn cưa đùn ra
- Cành bị đục héo khô, dễ gãy khi có gió

**Sâu đục quả (Conogethes punctiferalis):**
- Ấu trùng màu hồng, đục vào trái từ cuống hoặc kẽ gai
- Phân sâu đùn ra ngoài lỗ đục
- Trái bị sâu thường thối thứ phát do nấm khuẩn xâm nhập
- Trái rụng sau, giảm tỷ lệ thương phẩm`,
    symptomsList: [
      "Lỗ đục tròn trên thân/cành có phân mùn cưa",
      "Cành héo khô, dễ gãy",
      "Trái có lỗ đục nhỏ ở cuống hoặc kẽ gai",
      "Phân sâu đùn ra từ lỗ đục trên trái",
      "Trái thối thứ phát, rụng sớm",
    ],
    prevention: `**Biện pháp canh tác:**
- Kiểm tra định kỳ phát hiện sớm lỗ đục
- Cắt bỏ cành bị sâu đục, đốt tiêu hủy
- Quét vôi gốc cây đến độ cao 1m
- Bẫy đèn bắt bọ xén tóc trưởng thành ban đêm

**Vệ sinh vườn:**
- Thu gom trái rụng, tiêu hủy
- Phát quang bụi rậm xung quanh vườn`,
    treatment: {
      activeIngredients: [
        "Chlorpyrifos 48EC (tiêm vào lỗ đục)",
        "Fipronil 5SC",
        "Cypermethrin 25EC (phun ngừa)",
        "Emamectin benzoate 5WG",
      ],
      organicMethods: [
        "Nấm Beauveria bassiana + Metarhizium",
        "Nhét bông tẩm thuốc vào lỗ đục",
        "Bẫy pheromone thu hút trưởng thành",
      ],
      applicationMethod: `**Xử lý sâu đục thân:**
1. Dùng dây thép mềm chọc sâu chết trong lỗ đục
2. Tiêm Chlorpyrifos pha loãng vào lỗ đục
3. Bịt lỗ bằng đất sét ướt hoặc sáp ong
4. Quét vôi + Chlorpyrifos lên thân cây phòng đẻ trứng

**Xử lý sâu đục quả:**
- Phun Emamectin lúc trái còn nhỏ (sau đậu 2-3 tuần)
- Bao trái bằng túi vải không dệt
- Thu hoạch sớm trái bị sâu, tiêu hủy`,
      frequency: "3-4 lần trong mùa nuôi trái",
    },
    severity: "High",
    peakSeasons: ["Giai đoạn nuôi trái", "Đầu mùa mưa (T5-6)"],
    images: [
      "/images/diseases/stem-borer-hole.jpg",
      "/images/diseases/fruit-borer-damage.jpg",
    ],
    relatedIds: [],
    slug: "sau-duc-than-duc-qua",
  },

  // ============================================
  // 6. BỆNH CHÁY LÁ CHẾT NGỌN (Rhizoctonia)
  // ============================================
  {
    id: "rhizoctonia",
    name: "Bệnh cháy lá chết ngọn",
    scientificName: "Rhizoctonia solani",
    type: "Fungus",
    typeVi: "Nấm",
    affectedParts: ["Leaf", "Branch"],
    symptoms: `Bệnh cháy lá chết ngọn do nấm Rhizoctonia gây ra, phổ biến trên cây con và cây trong giai đoạn kiến thiết. Bệnh phát triển mạnh khi thời tiết nóng ẩm, mưa nắng xen kẽ.

**Triệu chứng trên lá:**
- Vết bệnh xuất hiện từ mép lá hoặc chóp lá
- Màu nâu đỏ đến nâu xám, có ranh giới không đều
- Vết bệnh lan nhanh từ ngọn xuống thân cành
- Lá khô cháy nhưng không rụng ngay

**Triệu chứng trên cành:**
- Ngọn non héo rũ, khô đen dần
- Vết bệnh có thể lan xuống cành bánh tẻ
- Cây giảm sinh trưởng rõ rệt
- Chồi non không phát triển được`,
    symptomsList: [
      "Vết cháy nâu đỏ từ mép và chóp lá",
      "Lá khô cháy nhưng không rụng",
      "Ngọn non héo rũ, khô đen",
      "Bệnh lan từ ngọn xuống cành",
      "Chồi non không phát triển",
    ],
    prevention: `**Biện pháp canh tác:**
- Tỉa cành tạo thông thoáng, đặc biệt cành dưới thấp
- Tránh tưới nước lên tán lá vào chiều tối
- Bón phân cân đối, không thừa đạm
- Che lưới giảm nắng cho cây con

**Phòng bệnh sinh học:**
- Phun Trichoderma định kỳ 2 tuần/lần mùa mưa
- Kết hợp Bacillus subtilis phun lá`,
    treatment: {
      activeIngredients: [
        "Validamycin 5SL (15-20ml/10 lít)",
        "Pencycuron 250SC",
        "Hexaconazole 5SC (10ml/10 lít)",
        "Carbendazim + Mancozeb",
      ],
      organicMethods: [
        "Trichoderma viride (phun lá + tưới gốc)",
        "Bacillus subtilis",
        "Dịch chiết tỏi + gừng",
      ],
      applicationMethod: `**Xử lý khi phát hiện:**
- Cắt bỏ phần lá, cành bệnh tiêu hủy (không để trong vườn)
- Phun Validamycin hoặc Hexaconazole kỹ toàn cây
- Chú ý phun kỹ mặt dưới lá và kẽ nách lá

**Phun phòng định kỳ:**
- Trong mùa mưa: phun mỗi 10-14 ngày
- Luân phiên Trichoderma và thuốc hóa học

**Chăm sóc sau xử lý:**
- Bổ sung phân bón lá kích thích ra đọt mới
- Tăng cường Kali để tăng sức đề kháng`,
      frequency: "10-14 ngày trong mùa mưa",
    },
    severity: "Medium",
    peakSeasons: ["Đầu mùa mưa", "Thời tiết nóng ẩm, mưa nắng xen kẽ"],
    images: [
      "/images/diseases/rhizoctonia-leaf.jpg",
      "/images/diseases/rhizoctonia-tip.jpg",
    ],
    relatedIds: ["phytophthora", "anthracnose"],
    slug: "benh-chay-la-chet-ngon-rhizoctonia",
  },
];

/** Get disease by ID */
export const getDiseaseById = (id: string): PestAndDisease | undefined => {
  return durianDiseases.find((disease) => disease.id === id);
};

/** Get disease by slug */
export const getDiseaseBySlug = (slug: string): PestAndDisease | undefined => {
  return durianDiseases.find((disease) => disease.slug === slug);
};

/** Get diseases by type */
export const getDiseasesByType = (type: PestAndDisease["type"]): PestAndDisease[] => {
  return durianDiseases.filter((disease) => disease.type === type);
};

/** Get diseases by affected part */
export const getDiseasesByAffectedPart = (part: PestAndDisease["affectedParts"][number]): PestAndDisease[] => {
  return durianDiseases.filter((disease) => disease.affectedParts.includes(part));
};

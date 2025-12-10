export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export const services: Service[] = [
  {
    id: "ai-plant-doctor",
    title: "AI Plant Doctor",
    description:
      "Chẩn đoán bệnh cây thông minh bằng AI. Chỉ cần chụp ảnh lá hoặc trái bất thường, hệ thống sẽ phân tích và đưa ra phác đồ điều trị chi tiết trong vài giây. Độ chính xác lên đến 95% với cơ sở dữ liệu hơn 50+ loại bệnh sầu riêng phổ biến.",
    iconName: "Stethoscope",
  },
  {
    id: "smart-farming-log",
    title: "Smart Farming Log",
    description:
      "Nhật ký canh tác thông minh giúp ghi chép, theo dõi và phân tích toàn bộ hoạt động chăm sóc vườn. Tự động nhắc lịch bón phân, phun thuốc, tưới nước dựa trên dữ liệu thời tiết và giai đoạn phát triển của cây.",
    iconName: "BookOpen",
  },
  {
    id: "quality-certification",
    title: "Quality Certification",
    description:
      "Hệ thống chứng nhận chất lượng và truy xuất nguồn gốc sầu riêng. Mỗi trái đều có mã QR riêng, người mua có thể quét để xem thông tin vườn trồng, quy trình canh tác, ngày thu hoạch và các chứng nhận an toàn thực phẩm.",
    iconName: "ShieldCheck",
  },
];

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Leaf, HandCoins, Store } from "lucide-react";

const services = [
  {
    title: "Tư Vấn Kỹ Thuật",
    icon: <Leaf className="w-10 h-10 text-primary" />,
    description: "Hỗ trợ bà con quy trình chăm sóc cây sầu riêng từ giai đoạn kiến thiết đến kinh doanh. Xử lý ra hoa, nuôi trái, phục hồi cây.",
    cta: "Đặt lịch tư vấn",
    badge: "Chuyên gia"
  },
  {
    title: "Thu Mua Sầu Riêng",
    icon: <HandCoins className="w-10 h-10 text-secondary" />,
    description: "Liên kết thu mua sầu riêng số lượng lớn tại vườn với giá cả cạnh tranh, minh bạch. Hợp đồng bao tiêu đầu ra.",
    cta: "Liên hệ bán",
    badge: "Giá tốt"
  },
  {
    title: "Cung Cấp Sỉ & Lẻ",
    icon: <Store className="w-10 h-10 text-orange-600" />,
    description: "Cung cấp sầu riêng Ri6, Dona chất lượng cao cho các đại lý, cửa hàng trái cây sạch và khách lẻ trên toàn quốc.",
    cta: "Xem sản phẩm",
    badge: "Organic"
  }
];

export default function Services() {
  return (
    <section className="py-20 bg-green-50/50">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Hệ Sinh Thái Cường Cường</h2>
          <p className="text-muted-foreground">Chúng tôi không chỉ bán sầu riêng, chúng tôi đồng hành cùng nhà nông.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="border-none shadow-lg hover:-translate-y-2 transition-transform duration-300 overflow-hidden group">
              <CardHeader className="bg-white pb-8 pt-8">
                <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-background rounded-xl group-hover:bg-primary/10 transition-colors">
                        {service.icon}
                    </div>
                    <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground hover:bg-secondary/30">
                        {service.badge}
                    </Badge>
                </div>
                <CardTitle className="text-2xl font-bold text-gray-800 group-hover:text-primary transition-colors">
                    {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="bg-white">
                <p className="text-gray-600 mb-6 min-h-[80px]">{service.description}</p>
                <button className="text-primary font-bold hover:underline flex items-center gap-2">
                    {service.cta} <span aria-hidden="true">&rarr;</span>
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
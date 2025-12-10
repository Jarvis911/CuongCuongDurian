import { Sprout, Sun, Truck, CheckCircle } from "lucide-react";

const steps = [
  {
    title: "Ươm Mầm & Chọn Giống",
    description: "Chúng tôi tuyển chọn những cây giống Dona, Ri6 khỏe mạnh nhất, phù hợp với thổ nhưỡng Krông Pắc.",
    icon: <Sprout className="w-6 h-6 text-white" />,
    color: "bg-green-600"
  },
  {
    title: "Chăm Sóc Hữu Cơ",
    description: "Quy trình chăm sóc hạn chế hóa học, ưu tiên phân bón hữu cơ, giữ gìn hệ sinh thái đất.",
    icon: <Sun className="w-6 h-6 text-white" />,
    color: "bg-yellow-500"
  },
  {
    title: "Thu Hoạch Đúng Độ",
    description: "Chỉ cắt khi trái đạt độ già tiêu chuẩn, đảm bảo cơm vàng, hạt lép, hương vị trọn vẹn.",
    icon: <CheckCircle className="w-6 h-6 text-white" />,
    color: "bg-primary"
  },
  {
    title: "Trao Tận Tay Bạn",
    description: "Vận chuyển hỏa tốc, bảo hành 1 đổi 1, mang hương vị Tây Nguyên đến mọi miền.",
    icon: <Truck className="w-6 h-6 text-white" />,
    color: "bg-orange-500"
  }
];

export default function StoryTimeline() {
  return (
    <section className="py-20 bg-background">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Hành Trình Trái Ngọt</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Mỗi trái sầu riêng Cường Cường là kết tinh của 120 ngày nắng gió và sự chăm sóc tỉ mỉ.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gray-200 hidden md:block"></div>

          <div className="space-y-12">
            {steps.map((step, index) => (
              <div key={index} className={`flex flex-col md:flex-row items-center justify-between ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Content Side */}
                <div className="w-full md:w-5/12 p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <h3 className="text-xl font-bold text-primary mb-2">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>

                {/* Icon Center */}
                <div className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center shadow-lg my-4 md:my-0 ${step.color}`}>
                  {step.icon}
                </div>

                {/* Empty Side for balance */}
                <div className="w-full md:w-5/12 hidden md:block"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
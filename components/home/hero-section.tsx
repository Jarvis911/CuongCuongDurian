import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image với Overlay gradient */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/vuon-sau-rieng.jpg')" }} 
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-background"></div>
      </div>

      <div className="container relative z-10 text-center px-4">
        <span className="inline-block py-1 px-3 rounded-full bg-secondary text-secondary-foreground text-sm font-semibold mb-4 tracking-wide">
          SINCE 2010 • KRÔNG PẮC, DAK LAK
        </span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Hành Trình Từ Đất Đỏ <br />
          Đến <span className="text-secondary">Vị Ngọt Đam Mê</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
          Sầu riêng Cường Cường mang đến những trái sầu riêng chuẩn sạch, 
          được chăm sóc bằng quy trình hữu cơ và tình yêu của người nông dân Tây Nguyên.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 text-lg h-12">
            Đặt mua ngay
          </Button>
          <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20 rounded-full px-8 text-lg h-12">
            Tìm hiểu quy trình
          </Button>
        </div>
      </div>
    </section>
  );
}
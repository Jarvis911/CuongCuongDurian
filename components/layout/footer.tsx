import Link from "next/link";
import { Facebook, Instagram, MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Cột 1: Giới thiệu */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-secondary">Cường Cường</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Thương hiệu sầu riêng uy tín tại Krông Pắc. Chúng tôi cam kết mang đến những trái sầu riêng sạch, chuẩn vị và giải pháp nông nghiệp bền vững.
            </p>
            <div className="flex gap-4 pt-2">
              <Link href="#" className="bg-white/10 p-2 rounded-full hover:bg-secondary hover:text-secondary-foreground transition-all">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="bg-white/10 p-2 rounded-full hover:bg-secondary hover:text-secondary-foreground transition-all">
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Cột 2: Liên kết nhanh */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-white">Khám Phá</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="#" className="hover:text-secondary transition-colors">Về chúng tôi</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Quy trình canh tác</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Sản phẩm sầu riêng</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Dịch vụ kỹ thuật</Link></li>
              <li><Link href="#" className="hover:text-secondary transition-colors">Tin tức nhà nông</Link></li>
            </ul>
          </div>

          {/* Cột 3: Liên hệ */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-white">Liên Hệ</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary shrink-0" />
                <span>Thôn X, Xã Ea Yông, Huyện Krông Pắc, Tỉnh Đắk Lắk</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-secondary shrink-0" />
                <span>09xx.xxx.xxx (Mr. Cường)</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-secondary shrink-0" />
                <span>lienhe@sauriengcuongcuong.com</span>
              </li>
            </ul>
          </div>

          {/* Cột 4: Newsletter */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-white">Nhận Báo Giá</h4>
            <p className="text-sm text-gray-300">
              Đăng ký để nhận báo giá sỉ hàng ngày và kỹ thuật chăm sóc cây mới nhất.
            </p>
            <div className="flex flex-col gap-2">
              <Input 
                type="email" 
                placeholder="Email của bạn" 
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus-visible:ring-secondary"
              />
              <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-bold">
                Đăng ký ngay <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© 2024 Sầu Riêng Cường Cường. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white">Điều khoản</Link>
            <Link href="#" className="hover:text-white">Chính sách bảo mật</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
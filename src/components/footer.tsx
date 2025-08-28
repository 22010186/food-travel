import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Facebook,
  Instagram,
  Youtube,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Logo from "./logo";

const Footer = () => {
  return (
    <footer className="bg-vietnamese-warm text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <Logo />
            </div>
            <p className="text-primary-foreground/80 mb-4">
              Khám phá ẩm thực Việt Nam qua hành trình đầy màu sắc từ Bắc vào
              Nam.
            </p>
            <p className="text-primary-foreground/60 text-sm italic">
              Discover Vietnamese cuisine through a colorful journey from North
              to South.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Liên Kết Nhanh</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#explore"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  Khám Phá Món Ăn
                </a>
              </li>
              <li>
                <a
                  href="#restaurants"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  Nhà Hàng
                </a>
              </li>
              <li>
                <a
                  href="#tours"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  Food Tour
                </a>
              </li>
              <li>
                <a
                  href="#community"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  Cộng Đồng
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  Về Chúng Tôi
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Hỗ Trợ</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  Trung Tâm Trợ Giúp
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  Chính Sách Bảo Mật
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  Điều Khoản Sử Dụng
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  Liên Hệ
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Đăng Ký Nhận Tin</h4>
            <p className="text-primary-foreground/80 mb-4 text-sm">
              Nhận thông tin về món ăn mới và ưu đãi đặc biệt
            </p>
            <div className="flex gap-2 mb-4">
              <Input
                placeholder="Email của bạn"
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
              />
              <Button variant="secondary" size="sm">
                <Mail className="h-4 w-4" />
              </Button>
            </div>

            {/* Social Media */}
            <div className="flex gap-3">
              <Button
                variant="ghost"
                size="sm"
                className="text-primary-foreground hover:text-secondary"
              >
                <Facebook className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-primary-foreground hover:text-secondary"
              >
                <Instagram className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-primary-foreground hover:text-secondary"
              >
                <Youtube className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8">
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-secondary" />
              <span className="text-primary-foreground/80">
                123 Phố Cổ, Hà Nội, Việt Nam
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-secondary" />
              <span className="text-primary-foreground/80">
                +84 24 3825 1234
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-secondary" />
              <span className="text-primary-foreground/80">
                info@vietnamfoodtravel.com
              </span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © 2024 Vietnam Food Travel. Tất cả quyền được bảo lưu. | All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-vietnamese-food.jpg";
import { Search, MapPin, Star } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="/images/food-banner.jpg"
          alt="Vietnamese cuisine spread featuring pho, banh mi, spring rolls and coffee"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-(image:--gradient-hero)"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Khám Phá{" "}
            <span className="bg-(image:--gradient-sunset) bg-clip-text text-transparent">
              Ẩm Thực Việt Nam
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 leading-relaxed">
            Hành trình trải nghiệm văn hóa ẩm thực đặc sắc từ Bắc vào Nam
            <br />
            <span className="text-lg">
              Discover Vietnamese culinary heritage from North to South
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="text-lg px-8 py-4 h-14">
              <Search className="mr-2 h-5 w-5" />
              Khám Phá Món Ăn
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="text-lg px-8 py-4 h-14"
            >
              <MapPin className="mr-2 h-5 w-5" />
              Tìm Nhà Hàng
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">
                500+
              </div>
              <div className="text-primary-foreground/80">Món Ăn Đặc Sản</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">
                63
              </div>
              <div className="text-primary-foreground/80">Tỉnh Thành</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Star className="h-6 w-6 text-secondary mr-1 fill-current" />
                <span className="text-3xl md:text-4xl font-bold text-secondary">
                  4.9
                </span>
              </div>
              <div className="text-primary-foreground/80">
                Đánh Giá Người Dùng
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-float">
        <div className="w-16 h-16 bg-secondary/20 rounded-full backdrop-blur-sm"></div>
      </div>
      <div
        className="absolute bottom-32 right-16 animate-float"
        style={{ animationDelay: "1s" }}
      >
        <div className="w-12 h-12 bg-accent/20 rounded-full backdrop-blur-sm"></div>
      </div>
    </section>
  );
};

export default Hero;

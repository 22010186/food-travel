import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Users, Globe, Target, Award, ArrowRight } from "lucide-react";

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Nguyễn Văn A",
      role: "CEO & Founder",
      expertise: "Product Strategy",
    },
    { name: "Trần Thị B", role: "CTO", expertise: "Technology" },
    { name: "Lê Văn C", role: "Head of Content", expertise: "Culinary Expert" },
    { name: "Phạm Thị D", role: "UX Designer", expertise: "User Experience" },
  ];

  const milestones = [
    {
      year: "2024",
      title: "Ra mắt ứng dụng",
      description: "Phiên bản beta tại Hà Nội, Huế, TP.HCM",
    },
    {
      year: "2025",
      title: "Mở rộng toàn quốc",
      description: "Phủ sóng 34 tỉnh thành",
    },
    {
      year: "2026",
      title: "Tích hợp AI & AR",
      description: "Công nghệ tiên tiến cho trải nghiệm tốt hơn",
    },
    {
      year: "2027",
      title: "Quốc tế hóa",
      description: "Xuất khẩu ra thị trường Đông Á",
    },
  ];

  const partners = [
    "Hiệp hội Du lịch Việt Nam",
    "Hiệp hội Ẩm thực Việt Nam",
    "Tổng cục Du lịch",
    "UNESCO Việt Nam",
  ];

  return (
    <main className="pt-0">
      {/* Hero Section */}
      <section className="relative h-96 overflow-hidden">
        <img
          src="/images/food-banner.jpg"
          alt="Vietnamese market and food culture"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-(image:--gradient-hero)"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-4">
              Về Chúng Tôi
            </h1>
            <p className="text-xl text-primary-foreground/90 max-w-2xl">
              Kết nối và quảng bá ẩm thực Việt Nam ra thế giới
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <Card className="p-8 text-center shadow-elegant">
              <div className="w-16 h-16 bg-gradient-sunset rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Sứ Mệnh
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Tạo ra nền tảng số toàn diện nhất về ẩm thực Việt Nam, giúp du
                khách dễ dàng khám phá, trải nghiệm và kết nối với văn hóa ẩm
                thực đặc sắc của từng vùng miền.
              </p>
            </Card>

            <Card className="p-8 text-center shadow-elegant">
              <div className="w-16 h-16 bg-gradient-sunrise rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Tầm Nhìn
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Trở thành "thương hiệu du lịch ẩm thực quốc gia" được công nhận
                toàn cầu, quảng bá hình ảnh Việt Nam qua những món ăn đặc trưng
                và văn hóa ẩm thực phong phú.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Giá Trị <span className="text-primary">Cốt Lõi</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Những nguyên tắc định hướng mọi hoạt động của chúng tôi
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                Đam Mê Ẩm Thực
              </h3>
              <p className="text-muted-foreground">
                Yêu thích và tôn trọng văn hóa ẩm thực Việt Nam, từ những món ăn
                bình dân đến cao cấp.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-10 w-10 text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                Cộng Đồng
              </h3>
              <p className="text-muted-foreground">
                Xây dựng cộng đồng những người yêu thích ẩm thực, chia sẻ kinh
                nghiệm và kết nối.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-10 w-10 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                Chất Lượng
              </h3>
              <p className="text-muted-foreground">
                Cam kết cung cấp thông tin chính xác, địa điểm uy tín và trải
                nghiệm tốt nhất.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Đội Ngũ <span className="text-primary">Của Chúng Tôi</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Những con người đam mê ẩm thực và công nghệ
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {teamMembers.map((member, index) => (
              <Card
                key={index}
                className="p-6 text-center shadow-elegant hover:shadow-vietnamese transition-all duration-300"
              >
                <div className="w-20 h-20 bg-gradient-sunset rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-primary font-medium mb-2">{member.role}</p>
                <Badge variant="secondary">{member.expertise}</Badge>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Lộ Trình <span className="text-primary">Phát Triển</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Kế hoạch dài hạn để trở thành nền tảng ẩm thực hàng đầu
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex gap-8 items-center">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-primary-foreground font-bold">
                        {milestone.year}
                      </span>
                    </div>
                  </div>
                  <Card className="flex-1 p-6 shadow-elegant">
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {milestone.description}
                    </p>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Đối Tác <span className="text-primary">& Nhà Tài Trợ</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Cùng chung tay quảng bá ẩm thực Việt Nam
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {partners.map((partner, index) => (
              <Card
                key={index}
                className="p-6 text-center shadow-elegant hover:shadow-vietnamese transition-all duration-300"
              >
                <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🤝</span>
                </div>
                <h3 className="font-semibold text-foreground">{partner}</h3>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <Card className="p-12 max-w-3xl mx-auto shadow-elegant">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Tham Gia Cùng Chúng Tôi
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Cùng xây dựng cộng đồng ẩm thực Việt Nam lớn mạnh nhất
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-(image:--gradient-sunrise)">
                Tham Gia Cộng Đồng
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg">
                Liên Hệ Hợp Tác
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </main>
  );
}

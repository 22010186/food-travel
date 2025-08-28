import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin } from "lucide-react";

const RegionalCuisine = () => {
  const regions = [
    {
      name: "Miền Bắc",
      nameEn: "Northern Vietnam",
      description:
        "Hương vị đậm đà, tinh tế với những món ăn mang đậm nét văn hóa cung đình",
      descriptionEn:
        "Rich and refined flavors with dishes carrying royal culinary heritage",
      image: "/images/pho.jpg",
      dishes: ["Phở Bò", "Bún Chả", "Chả Cá Lã Vọng", "Bánh Cuốn"],
      color: "bg-primary",
    },
    {
      name: "Miền Trung",
      nameEn: "Central Vietnam",
      description: "Ẩm thực cung đình Huế với vị cay nồng đặc trưng",
      descriptionEn: "Imperial Hue cuisine with characteristic spicy flavors",
      image: "/images/spring-roll.jpg",
      dishes: ["Bún Bò Huế", "Bánh Khoái", "Mì Quảng", "Cơm Hến"],
      color: "bg-accent",
    },
    {
      name: "Miền Nam",
      nameEn: "Southern Vietnam",
      description: "Hương vị ngọt thanh, hài hòa với nhiều loại rau thơm",
      descriptionEn: "Sweet and balanced flavors with abundant fresh herbs",
      image: "/images/banhmi.jpg",
      dishes: ["Bánh Mì", "Gỏi Cuốn", "Cơm Tấm", "Hủ Tiếu"],
      color: "bg-secondary",
    },
  ];

  return (
    <section className="py-20 bg-(image:--gradient-subtle)">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Ẩm Thực{" "}
            <span className="bg-clip-text text-transparent bg-(image:--gradient-sunset)">
              Ba Miền
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Khám phá sự đa dạng và phong phú của ẩm thực Việt Nam từ Bắc vào Nam
          </p>
          <p className="text-lg text-muted-foreground/80 mt-2">
            Explore the diversity and richness of Vietnamese cuisine from North
            to South
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {regions.map((region, index) => (
            <Card
              key={region.name}
              className="group overflow-hidden shadow-elegant hover:shadow-vietnamese transition-all duration-500 animate-fade-in-up"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={region.image}
                  alt={`${region.name} cuisine specialties`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div
                  className={`absolute inset-0 ${region.color}/80 group-hover:${region.color}/60 transition-colors duration-300`}
                ></div>
                <div className="absolute top-4 left-4">
                  <span className="bg-card/90 text-card-foreground px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm">
                    <MapPin className="inline h-4 w-4 mr-1" />
                    {region.nameEn}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {region.name}
                </h3>
                <p className="text-muted-foreground mb-1">
                  {region.description}
                </p>
                <p className="text-muted-foreground/70 text-sm mb-4 italic">
                  {region.descriptionEn}
                </p>

                <div className="mb-4">
                  <h4 className="font-semibold text-foreground mb-2">
                    Món ăn đặc trưng:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {region.dishes.map((dish) => (
                      <span
                        key={dish}
                        className="bg-muted text-muted-foreground px-2 py-1 rounded text-sm"
                      >
                        {dish}
                      </span>
                    ))}
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full group-hover:border-primary group-hover:text-primary transition-colors"
                >
                  Khám Phá Thêm
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RegionalCuisine;

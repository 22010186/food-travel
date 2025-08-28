import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Clock, Phone } from "lucide-react";

const FeaturedRestaurants = () => {
  const restaurants = [
    {
      name: "Phở Thìn Bờ Hồ",
      nameEn: "Pho Thin Bo Ho",
      location: "Hà Nội",
      locationEn: "Hanoi",
      rating: 4.8,
      reviews: 1250,
      specialty: "Phở Bò Tái",
      price: "50,000 - 80,000₫",
      openTime: "6:00 - 22:00",
      description: "Quán phở lâu đời với hương vị truyền thống Hà Nội",
      descriptionEn: "Traditional Hanoi pho restaurant with authentic flavors",
      verified: true,
    },
    {
      name: "Bún Chả Hương Liên",
      nameEn: "Bun Cha Huong Lien",
      location: "Hà Nội",
      locationEn: "Hanoi",
      rating: 4.7,
      reviews: 890,
      specialty: "Bún Chả Obama",
      price: "40,000 - 60,000₫",
      openTime: "8:00 - 21:00",
      description: "Nổi tiếng với bún chả được Tổng thống Obama thưởng thức",
      descriptionEn: "Famous for the bun cha enjoyed by President Obama",
      verified: true,
    },
    {
      name: "Quán Ăn Ngon 138",
      nameEn: "Quan An Ngon 138",
      location: "TP.HCM",
      locationEn: "Ho Chi Minh City",
      rating: 4.6,
      reviews: 2100,
      specialty: "Món Ăn Ba Miền",
      price: "80,000 - 150,000₫",
      openTime: "10:00 - 22:00",
      description: "Tổng hợp các món ăn đặc sản từ ba miền",
      descriptionEn: "Collection of specialties from three regions",
      verified: true,
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nhà Hàng{" "}
            <span className="bg-clip-text text-transparent bg-(image:--gradient-sunset)">
              Được Yêu Thích
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-2">
            Những địa chỉ ăn uống được kiểm chứng và đánh giá cao bởi cộng đồng
          </p>
          <p className="text-lg text-muted-foreground/80">
            Verified dining destinations highly rated by the community
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-12">
          {/* Featured Image */}
          <div className="relative overflow-hidden rounded-lg shadow-elegant">
            <img
              src="/images/vietnam-market.jpg"
              alt="Traditional Vietnamese market with fresh ingredients"
              className="object-fill object size-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-vietnamese-warm/80 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-primary-foreground">
              <h3 className="text-2xl font-bold mb-2">Chợ Truyền Thống</h3>
              <p className="text-lg opacity-90">
                Nơi bắt đầu của mọi hương vị Việt Nam
              </p>
              <p className="text-sm opacity-75 italic">
                Where all Vietnamese flavors begin
              </p>
            </div>
          </div>

          {/* Restaurant List */}
          <div className="space-y-6">
            {restaurants.map((restaurant, index) => (
              <Card
                key={restaurant.name}
                className="p-6 hover:shadow-warm transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl font-bold text-foreground">
                        {restaurant.name}
                      </h3>
                      {restaurant.verified && (
                        <Badge
                          variant="secondary"
                          className="text-xs bg-vietnamese-gold"
                        >
                          Xác Thực
                        </Badge>
                      )}
                    </div>
                    <p className="text-muted-foreground text-sm italic">
                      {restaurant.nameEn}
                    </p>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm mt-1">
                      <MapPin className="h-4 w-4" />
                      <span>{restaurant.location}</span>
                      <span className="text-xs">({restaurant.locationEn})</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 mb-1">
                      <Star className="h-4 w-4 fill-vietnamese-gold text-vietnamese-gold" />
                      <span className="font-semibold">{restaurant.rating}</span>
                      <span className="text-muted-foreground text-sm">
                        ({restaurant.reviews})
                      </span>
                    </div>
                    <p className="text-sm font-medium text-primary">
                      {restaurant.specialty}
                    </p>
                  </div>
                </div>

                <p className="text-muted-foreground mb-1">
                  {restaurant.description}
                </p>
                <p className="text-muted-foreground/70 text-sm italic mb-3">
                  {restaurant.descriptionEn}
                </p>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{restaurant.openTime}</span>
                    </div>

                    <Badge
                      variant="outline"
                      className="text-lg text-vietnamese-red"
                    >
                      {restaurant.price}
                    </Badge>
                  </div>
                  <Button variant="outline" size="sm">
                    <Phone className="h-4 w-4 mr-1" />
                    Liên Hệ
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Button size="lg" className="px-8">
            <MapPin className="mr-2 h-5 w-5" />
            Xem Tất Cả Nhà Hàng
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedRestaurants;

import { MapPin, Star, Phone, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type RestaurantGrid = {
  id: number;
  name: string;
  type: string;
  cuisine: string;
  rating: number;
  reviews: number;
  priceRange: string;
  address: string;
  phone: string;
  hours: string;
  image: string;
  specialties: string[];
};

const RestaurantGrid = ({ restaurants }: { restaurants: RestaurantGrid[] }) => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map Section */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <h3 className="text-xl font-bold text-foreground mb-4">
                Bản Đồ Địa Điểm
              </h3>
              <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">Bản đồ tương tác</p>
                  <p className="text-sm text-muted-foreground/70">
                    Hiển thị vị trí nhà hàng
                  </p>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4">
                Xem Bản Đồ Lớn
              </Button>
            </Card>
          </div>

          {/* Restaurants List */}
          <div className="lg:col-span-2 space-y-6">
            {restaurants.map((restaurant, index) => (
              <Card
                key={restaurant.id}
                className="overflow-hidden shadow-elegant hover:shadow-vietnamese transition-all duration-300 animate-fade-in-up cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="md:flex">
                  <div className="md:w-1/3 h-48 md:h-auto">
                    <div className="w-full h-full bg-muted flex items-center justify-center">
                      <span className="text-muted-foreground">
                        Ảnh nhà hàng
                      </span>
                    </div>
                  </div>

                  <div className="md:w-2/3 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-foreground mb-1">
                          {restaurant.name}
                        </h3>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge
                            variant="secondary"
                            className="bg-vietnamese-gold"
                          >
                            {restaurant.type}
                          </Badge>
                          <Badge variant="outline">{restaurant.cuisine}</Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center mb-1">
                          <Star className="h-4 w-4 text-vietnamese-gold fill-vietnamese-gold mr-1" />
                          <span className="font-semibold">
                            {restaurant.rating}
                          </span>
                          <span className="text-sm text-muted-foreground ml-1">
                            ({restaurant.reviews})
                          </span>
                        </div>
                        <p className="text-sm font-medium text-primary">
                          {restaurant.priceRange}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-muted-foreground">
                        <MapPin className="h-4 w-4 mr-2" />
                        <span className="text-sm">{restaurant.address}</span>
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <Phone className="h-4 w-4 mr-2" />
                        <span className="text-sm">{restaurant.phone}</span>
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <Clock className="h-4 w-4 mr-2" />
                        <span className="text-sm">{restaurant.hours}</span>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-semibold text-foreground mb-2">
                        Món ăn đặc trưng:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {restaurant.specialties.map((dish) => (
                          <span
                            key={dish}
                            className="bg-muted text-muted-foreground px-2 py-1 rounded text-sm"
                          >
                            {dish}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm">Xem Chi Tiết</Button>
                      <Button variant="outline" size="sm">
                        <MapPin className="h-4 w-4 mr-1" />
                        Chỉ Đường
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}

            {/* Load More */}
            <div className="text-center pt-8">
              <Button variant="outline" size="lg">
                Xem Thêm Nhà Hàng
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RestaurantGrid;

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Filter } from "lucide-react";
import RestaurantGrid from "./components/restaurant-grid";
import TextHero from "@/components/text-hero";

export default function RestaurantsPage() {
  const restaurants = [
    {
      id: 1,
      name: "Phở Hàng Trống",
      type: "Nhà hàng truyền thống",
      cuisine: "Miền Bắc",
      rating: 4.8,
      reviews: 1234,
      priceRange: "50-150k",
      address: "31 Hàng Trống, Hoàn Kiếm, Hà Nội",
      phone: "024 3825 xxxx",
      hours: "6:00 - 22:00",
      image: "/placeholder.svg",
      specialties: ["Phở Bò", "Phở Gà", "Chả Cá"],
    },
    {
      id: 2,
      name: "Bún Chả Đắc Kim",
      type: "Quán ăn địa phương",
      cuisine: "Miền Bắc",
      rating: 4.7,
      reviews: 856,
      priceRange: "30-100k",
      address: "1 Hàng Mành, Hoàn Kiếm, Hà Nội",
      phone: "024 3828 xxxx",
      hours: "11:00 - 21:00",
      image: "/placeholder.svg",
      specialties: ["Bún Chả", "Nem Nướng", "Chả Cốm"],
    },
    {
      id: 3,
      name: "Cơm Tấm Sài Gòn",
      type: "Street food",
      cuisine: "Miền Nam",
      rating: 4.6,
      reviews: 432,
      priceRange: "25-80k",
      address: "Nguyễn Văn Cừ, Quận 1, TP.HCM",
      phone: "028 3925 xxxx",
      hours: "6:00 - 23:00",
      image: "/placeholder.svg",
      specialties: ["Cơm Tấm", "Bánh Mì", "Chè"],
    },
  ];

  return (
    <main className="pt-16">
      {/* Header */}
      <TextHero
        heroOne="Địa Điểm"
        heroTwo="Ăn Uống"
        description="Khám phá hàng ngàn nhà hàng và quán ăn uy tín được cộng đồng khuyên dùng"
      >
        {/* Search & Filters */}
        <div className="max-w-6xl mx-auto bg-card rounded-lg shadow-elegant p-6">
          <div className="grid md:grid-cols-5 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Tìm nhà hàng, quán ăn..."
                  className="pl-10"
                />
              </div>
            </div>
            <Select>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Vùng miền" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả</SelectItem>
                <SelectItem value="north">Miền Bắc</SelectItem>
                <SelectItem value="central">Miền Trung</SelectItem>
                <SelectItem value="south">Miền Nam</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Loại hình" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả</SelectItem>
                <SelectItem value="restaurant">Nhà hàng</SelectItem>
                <SelectItem value="street">Street Food</SelectItem>
                <SelectItem value="cafe">Quán cà phê</SelectItem>
              </SelectContent>
            </Select>
            <Button className="bg-green-400 md:col-span-1">
              <Filter className="mr-2 h-4 w-4" />
              Lọc
            </Button>
          </div>
        </div>
      </TextHero>

      {/* Restaurant Grid */}
      <RestaurantGrid restaurants={restaurants} />
    </main>
  );
}

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, MapPin, Clock, Share2, Star, Route } from "lucide-react";
import TextHero from "@/components/text-hero";

export default function FoodTourPage() {
  const samplePlan = {
    morning: {
      time: "7:00 - 9:00",
      restaurant: "Phở Hàng Trống",
      dish: "Phở Bò",
      address: "31 Hàng Trống, Hoàn Kiếm",
      rating: 4.8,
    },
    lunch: {
      time: "12:00 - 13:30",
      restaurant: "Bún Chả Đắc Kim",
      dish: "Bún Chả",
      address: "1 Hàng Mành, Hoàn Kiếm",
      rating: 4.7,
    },
    dinner: {
      time: "18:00 - 20:00",
      restaurant: "Chả Cá Lã Vọng",
      dish: "Chả Cá Hà Nội",
      address: "14 Chả Cá, Hoàn Kiếm",
      rating: 4.6,
    },
  };

  const foodStyle = [
    "Món truyền thống",
    "Street food",
    "Nhà hàng cao cấp",
    "Ăn chay",
    "Hải sản",
    "Đặc sản địa phương",
  ];

  return (
    <main className="pt-16">
      {/* Header */}
      <TextHero
        heroOne="Lập Kế Hoạch"
        heroTwo="Chuyến Tham Quan Ẩm Thực"
        description="Tạo lịch trình ẩm thực cá nhân hóa cho hành trình khám phá của bạn"
      />

      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Planning Form */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center">
                <CalendarDays className="h-5 w-5 mr-2 text-primary" />
                Lập Kế Hoạch
              </h3>

              <div className="space-y-6">
                {/* Location */}
                <div>
                  <Label htmlFor="location" className="text-sm font-medium">
                    Địa điểm
                  </Label>
                  <Select>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Chọn tỉnh thành" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hanoi">Hà Nội</SelectItem>
                      <SelectItem value="hcm">TP. Hồ Chí Minh</SelectItem>
                      <SelectItem value="hue">Huế</SelectItem>
                      <SelectItem value="danang">Đà Nẵng</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Date */}
                <div>
                  <Label htmlFor="date" className="text-sm font-medium">
                    Ngày
                  </Label>
                  <Input type="date" id="date" />
                </div>

                {/* Duration */}
                <div>
                  <Label htmlFor="duration" className="text-sm font-medium">
                    Thời gian
                  </Label>
                  <Select>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Chọn thời gian" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="half">Nửa ngày</SelectItem>
                      <SelectItem value="full">Cả ngày</SelectItem>
                      <SelectItem value="multi">Nhiều ngày</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Group Size */}
                <div>
                  <Label htmlFor="people" className="text-sm font-medium">
                    Số người
                  </Label>
                  <Input
                    type="number"
                    id="people"
                    placeholder="2"
                    min="1"
                    max="20"
                  />
                </div>

                {/* Budget */}
                <div>
                  <Label htmlFor="budget" className="text-sm font-medium">
                    Ngân sách (VNĐ/người)
                  </Label>
                  <Select>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Chọn mức giá" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">100-300k</SelectItem>
                      <SelectItem value="medium">300-500k</SelectItem>
                      <SelectItem value="high">500k+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Preferences */}
                <div>
                  <Label className="text-sm font-medium mb-3 block">
                    Sở thích ẩm thực
                  </Label>
                  <div className="space-y-2">
                    {foodStyle.map((pref) => (
                      <div key={pref} className="flex items-center space-x-2">
                        <Checkbox
                          id={pref}
                          className="data-[state=checked]:border-vietnamese-gold data-[state=checked]:bg-vietnamese-gold data-[state=checked]:text-white dark:data-[state=checked]:border-vietnamese-gold dark:data-[state=checked]:bg-vietnamese-gold"
                        />
                        <Label htmlFor={pref} className="text-sm">
                          {pref}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Button className="w-full bg-vietnamese-green hover:bg-vietnamese-green/90 cursor-pointer">
                  <Route className="mr-2 h-4 w-4" />
                  Tạo Lịch Trình
                </Button>
              </div>
            </Card>
          </div>

          {/* Generated Plan */}
          <div className="lg:col-span-2">
            <Card className="p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-foreground">
                  Lịch Trình Gợi Ý
                </h3>
                <Badge className="bg-vietnamese-green text-primary-foreground">
                  Hà Nội - 1 ngày
                </Badge>
              </div>

              <div className="space-y-8">
                {/* Morning */}
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-(image:--gradient-sunrise) rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">Sáng</span>
                    </div>
                  </div>
                  <Card className="flex-1 p-6 border-l-4 border-l-primary">
                    <div className="flex items-center gap-2 mb-3">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">
                        {samplePlan.morning.time}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-foreground mb-2">
                      {samplePlan.morning.dish}
                    </h4>
                    <p className="text-muted-foreground mb-2">
                      {samplePlan.morning.restaurant}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-muted-foreground">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span className="text-sm">
                          {samplePlan.morning.address}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-vietnamese-gold fill-vietnamese-gold mr-1" />
                        <span className="text-sm font-medium">
                          {samplePlan.morning.rating}
                        </span>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Lunch */}
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-(image:--gradient-sunset) rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">Trưa</span>
                    </div>
                  </div>
                  <Card className="flex-1 p-6 border-l-4 border-l-secondary">
                    <div className="flex items-center gap-2 mb-3">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">
                        {samplePlan.lunch.time}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-foreground mb-2">
                      {samplePlan.lunch.dish}
                    </h4>
                    <p className="text-muted-foreground mb-2">
                      {samplePlan.lunch.restaurant}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-muted-foreground">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span className="text-sm">
                          {samplePlan.lunch.address}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-vietnamese-gold fill-vietnamese-gold mr-1" />
                        <span className="text-sm font-medium">
                          {samplePlan.lunch.rating}
                        </span>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Dinner */}
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-(image:--gradient-night) rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">Tối</span>
                    </div>
                  </div>
                  <Card className="flex-1 p-6 border-l-4 border-l-accent">
                    <div className="flex items-center gap-2 mb-3">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">
                        {samplePlan.dinner.time}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-foreground mb-2">
                      {samplePlan.dinner.dish}
                    </h4>
                    <p className="text-muted-foreground mb-2">
                      {samplePlan.dinner.restaurant}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-muted-foreground">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span className="text-sm">
                          {samplePlan.dinner.address}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-vietnamese-gold fill-vietnamese-gold mr-1" />
                        <span className="text-sm font-medium">
                          {samplePlan.dinner.rating}
                        </span>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-8 pt-6 border-t">
                <Button className="flex-1">
                  <MapPin className="mr-2 h-4 w-4" />
                  Xem Bản Đồ Tuyến Đường
                </Button>
                <Button variant="outline">Lưu Lịch Trình</Button>
                <Button variant="outline">
                  <Share2 className="mr-2 h-4 w-4" />
                  Chia Sẻ
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}

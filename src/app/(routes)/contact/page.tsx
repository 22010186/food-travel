import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Building,
  Users,
  MessageSquare,
} from "lucide-react";
import TextHero from "@/components/text-hero";

export default function ContactPage() {
  return (
    <main className="pt-16">
      {/* Header */}
      <TextHero
        heroOne="Liên Hệ"
        heroTwo="Hợp Tác"
        description="Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn"
      />

      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <Card className="p-6">
              <h3 className="text-xl font-bold text-foreground mb-6">
                Thông Tin Liên Hệ
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Email</h4>
                    <p className="text-muted-foreground">
                      contact@vietnamfoodtravel.com
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                    <Phone className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      Điện thoại
                    </h4>
                    <p className="text-muted-foreground">+84 (24) 3555 xxxx</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Địa chỉ</h4>
                    <p className="text-muted-foreground">
                      Tầng 10, Tòa nhà ABC
                      <br />
                      123 Đường XYZ, Quận 1<br />
                      TP. Hồ Chí Minh, Việt Nam
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-bold text-foreground mb-6">
                Giờ Làm Việc
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Thứ 2 - Thứ 6:</span>
                  <span className="font-medium">8:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Thứ 7:</span>
                  <span className="font-medium">9:00 - 17:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Chủ nhật:</span>
                  <span className="font-medium">Nghỉ</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-bold text-foreground mb-6">
                Mạng Xã Hội
              </h3>
              <div className="flex gap-4">
                <Button variant="outline" size="sm">
                  Facebook
                </Button>
                <Button variant="outline" size="sm">
                  Instagram
                </Button>
                <Button variant="outline" size="sm">
                  YouTube
                </Button>
              </div>
            </Card>
          </div>

          {/* Contact Forms */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="general" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger
                  value="general"
                  className="flex items-center gap-2"
                >
                  <MessageSquare className="h-4 w-4" />
                  Liên Hệ Chung
                </TabsTrigger>
                <TabsTrigger
                  value="partner"
                  className="flex items-center gap-2"
                >
                  <Building className="h-4 w-4" />
                  Hợp Tác
                </TabsTrigger>
                <TabsTrigger
                  value="feedback"
                  className="flex items-center gap-2"
                >
                  <Users className="h-4 w-4" />
                  Góp Ý
                </TabsTrigger>
              </TabsList>

              {/* General Contact */}
              <TabsContent value="general" className="mt-8">
                <Card className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-6">
                    Gửi Tin Nhắn
                  </h3>
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name">Họ và tên *</Label>
                        <Input id="name" placeholder="Nhập họ tên của bạn" />
                      </div>
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="example@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="phone">Số điện thoại</Label>
                        <Input id="phone" placeholder="Số điện thoại của bạn" />
                      </div>
                      <div>
                        <Label htmlFor="subject">Chủ đề</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Chọn chủ đề" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="support">
                              Hỗ trợ kỹ thuật
                            </SelectItem>
                            <SelectItem value="business">
                              Hợp tác kinh doanh
                            </SelectItem>
                            <SelectItem value="feedback">
                              Góp ý/Phản hồi
                            </SelectItem>
                            <SelectItem value="other">Khác</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="message">Nội dung tin nhắn *</Label>
                      <Textarea
                        id="message"
                        placeholder="Nhập nội dung tin nhắn của bạn..."
                        rows={6}
                      />
                    </div>

                    <Button size="lg" className="w-full">
                      <Send className="mr-2 h-5 w-5" />
                      Gửi Tin Nhắn
                    </Button>
                  </form>
                </Card>
              </TabsContent>

              {/* Partner Registration */}
              <TabsContent value="partner" className="mt-8">
                <Card className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    Đăng Ký Hợp Tác
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Dành cho nhà hàng, quán ăn, đầu bếp muốn tham gia nền tảng
                  </p>

                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="business-name">
                          Tên cơ sở kinh doanh *
                        </Label>
                        <Input
                          id="business-name"
                          placeholder="Tên nhà hàng/quán ăn"
                        />
                      </div>
                      <div>
                        <Label htmlFor="contact-person">Người liên hệ *</Label>
                        <Input
                          id="contact-person"
                          placeholder="Họ tên người đại diện"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="business-email">Email liên hệ *</Label>
                        <Input
                          id="business-email"
                          type="email"
                          placeholder="email@nhahang.com"
                        />
                      </div>
                      <div>
                        <Label htmlFor="business-phone">Số điện thoại *</Label>
                        <Input
                          id="business-phone"
                          placeholder="Số điện thoại cơ sở"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="business-address">Địa chỉ cơ sở *</Label>
                      <Input
                        id="business-address"
                        placeholder="Địa chỉ chi tiết của nhà hàng/quán ăn"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="business-type">
                          Loại hình kinh doanh
                        </Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Chọn loại hình" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="restaurant">Nhà hàng</SelectItem>
                            <SelectItem value="street-food">
                              Street Food
                            </SelectItem>
                            <SelectItem value="cafe">Quán cà phê</SelectItem>
                            <SelectItem value="food-court">
                              Food Court
                            </SelectItem>
                            <SelectItem value="other">Khác</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="cuisine-type">Loại ẩm thực</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Chọn ẩm thực" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="north">Miền Bắc</SelectItem>
                            <SelectItem value="central">Miền Trung</SelectItem>
                            <SelectItem value="south">Miền Nam</SelectItem>
                            <SelectItem value="mixed">Đa vùng miền</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="specialties">Món ăn đặc trưng</Label>
                      <Textarea
                        id="specialties"
                        placeholder="Liệt kê các món ăn chính của cơ sở..."
                        rows={3}
                      />
                    </div>

                    <div>
                      <Label htmlFor="partnership-goals">
                        Mục tiêu hợp tác
                      </Label>
                      <Textarea
                        id="partnership-goals"
                        placeholder="Chia sẻ mong muốn và mục tiêu hợp tác với Vietnam Food Travel..."
                        rows={4}
                      />
                    </div>

                    <Button size="lg" className="w-full">
                      <Building className="mr-2 h-5 w-5" />
                      Gửi Đăng Ký Hợp Tác
                    </Button>
                  </form>
                </Card>
              </TabsContent>

              {/* Feedback Form */}
              <TabsContent value="feedback" className="mt-8">
                <Card className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    Góp Ý & Phản Hồi
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Chia sẻ ý kiến để giúp chúng tôi cải thiện dịch vụ
                  </p>

                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="feedback-name">Họ và tên</Label>
                        <Input
                          id="feedback-name"
                          placeholder="Tên của bạn (không bắt buộc)"
                        />
                      </div>
                      <div>
                        <Label htmlFor="feedback-email">Email</Label>
                        <Input
                          id="feedback-email"
                          type="email"
                          placeholder="Email (không bắt buộc)"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="feedback-category">Loại phản hồi</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Chọn loại phản hồi" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="bug">Báo lỗi</SelectItem>
                          <SelectItem value="feature">
                            Đề xuất tính năng
                          </SelectItem>
                          <SelectItem value="content">
                            Góp ý nội dung
                          </SelectItem>
                          <SelectItem value="ui">
                            Giao diện người dùng
                          </SelectItem>
                          <SelectItem value="other">Khác</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="feedback-content">
                        Nội dung phản hồi *
                      </Label>
                      <Textarea
                        id="feedback-content"
                        placeholder="Chia sẻ chi tiết phản hồi của bạn..."
                        rows={6}
                      />
                    </div>

                    <Button size="lg" className="w-full">
                      <Send className="mr-2 h-5 w-5" />
                      Gửi Phản Hồi
                    </Button>
                  </form>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </main>
  );
}

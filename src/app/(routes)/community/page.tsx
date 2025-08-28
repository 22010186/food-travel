import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Heart,
  MessageCircle,
  Share2,
  Star,
  TrendingUp,
  Award,
} from "lucide-react";
import TextHero from "@/components/text-hero";
import PostForm from "./components/post-form";
import Posts from "./components/posts";
import Sidebar from "./components/sidebar";

export default function CommunityPage() {
  const posts = [
    {
      id: 1,
      author: "Minh Anh",
      avatar: "MA",
      time: "2 giờ trước",
      title: "Trải nghiệm Phở cuốn Nguyễn Hữu Huân - Hà Nội",
      content:
        "Mới thử món phở cuốn ở phố cổ, độc đáo và ngon tuyệt! Bánh phở mỏng, thịt bò tươi ngon, nước chấm đậm đà. Giá 35k/suất rất hợp lý.",
      images: ["/placeholder.svg"],
      likes: 24,
      comments: 8,
      rating: 5,
      tags: ["Phở", "Hà Nội", "Street Food"],
    },
    {
      id: 2,
      author: "Food Hunter",
      avatar: "FH",
      time: "5 giờ trước",
      title: "Review chi tiết Bánh xèo Bà Dưỡng - TP.HCM",
      content:
        "Bánh xèo giòn rụm, nhân đầy đặn với tôm, thịt, giá đỗ. Rau sống tươi ngon, nước chấm chua ngọt vừa miệng. Phục vụ nhanh, giá cả phải chăng.",
      images: ["/placeholder.svg", "/placeholder.svg"],
      likes: 67,
      comments: 15,
      rating: 4,
      tags: ["Bánh Xèo", "TP.HCM", "Món Miền Nam"],
    },
  ];

  const topReviewers = [
    { name: "Food Master", reviews: 245, badge: "🏆" },
    { name: "Taste Explorer", reviews: 189, badge: "🥈" },
    { name: "Culinary Journey", reviews: 156, badge: "🥉" },
  ];

  return (
    <main className="pt-16">
      {/* Header */}
      <TextHero
        heroOne="Cộng Đồng"
        heroTwo="Food Lovers"
        description="Chia sẻ trải nghiệm ẩm thực, kết nối với những người cùng đam mê"
      >
        <PostForm />
      </TextHero>

      <div className="container mx-auto px-4 py-16">
        <div className="relative grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="feed" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="feed">Bảng Tin</TabsTrigger>
                <TabsTrigger value="trending">Thịnh Hành</TabsTrigger>
                <TabsTrigger value="following">Đang Theo Dõi</TabsTrigger>
              </TabsList>

              <TabsContent value="feed" className="mt-8">
                <Posts posts={posts} />
              </TabsContent>

              <TabsContent value="trending" className="mt-8">
                <Card className="p-8 text-center">
                  <TrendingUp className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">
                    Bài Viết Thịnh Hành
                  </h3>
                  <p className="text-muted-foreground">
                    Khám phá những bài review và chia sẻ được yêu thích nhất
                  </p>
                </Card>
              </TabsContent>

              <TabsContent value="following" className="mt-8">
                <Card className="p-8 text-center">
                  <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Đang Theo Dõi</h3>
                  <p className="text-muted-foreground">
                    Xem bài viết từ những người bạn đang theo dõi
                  </p>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <Sidebar topReviewers={topReviewers} />
        </div>
      </div>
    </main>
  );
}

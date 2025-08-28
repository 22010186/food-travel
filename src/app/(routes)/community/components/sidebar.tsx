import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Award } from "lucide-react";

type SidebarProps = {
  topReviewers: {
    name: string;
    reviews: number;
    badge: string;
  }[];
};

const Sidebar = ({ topReviewers }: SidebarProps) => {
  const popularTags = [
    "Phở",
    "Bánh Mì",
    "Street Food",
    "Hà Nội",
    "TP.HCM",
    "Món Miền Bắc",
    "Cà Phê",
    "Chè",
  ];
  return (
    <div className=" space-y-8">
      {/* Top Reviewers */}
      <div className="sticky top-24">
        <Card className="p-6">
          <h3 className="text-xl font-bold text-foreground mb-6 flex items-center">
            <Award className="h-5 w-5 mr-2 text-primary" />
            Top Reviewers
          </h3>
          <div className="space-y-4">
            {topReviewers.map((reviewer, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="text-2xl">{reviewer.badge}</span>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">
                    {reviewer.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {reviewer.reviews} reviews
                  </p>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4">
            Xem Bảng Xếp Hạng
          </Button>
        </Card>

        {/* Popular Tags */}
        <Card className="p-6 mt-8">
          <h3 className="text-xl font-bold text-foreground mb-6">
            Tags Phổ Biến
          </h3>
          <div className="flex flex-wrap gap-2">
            {popularTags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-sm cursor-pointer bg-vietnamese-gold/70 hover:bg-vietnamese-red hover:text-white p-1 px-2"
              >
                #{tag}
              </Badge>
            ))}
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="p-6 mt-8">
          <h3 className="text-xl font-bold text-foreground mb-6">
            Hoạt Động Gần Đây
          </h3>
          <div className="space-y-3 text-sm">
            <p className="text-muted-foreground">
              <span className="font-medium text-foreground">Mai Anh</span> đã
              thích bài viết của bạn
            </p>
            <p className="text-muted-foreground">
              <span className="font-medium text-foreground">Food Hunter</span>{" "}
              đã comment vào review của bạn
            </p>
            <p className="text-muted-foreground">
              <span className="font-medium text-foreground">Taste Master</span>{" "}
              đã theo dõi bạn
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Sidebar;

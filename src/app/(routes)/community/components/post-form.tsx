import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { PlusCircle } from "lucide-react";

const PostForm = () => {
  return (
    <div className="max-w-2xl mx-auto">
      <Card className="p-6">
        <div className="flex items-center gap-4 mb-4">
          <Avatar>
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <Textarea
              placeholder="Chia sẻ trải nghiệm ẩm thực của bạn..."
              className="resize-none"
              rows={3}
            />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              📷 Ảnh
            </Button>
            <Button variant="outline" size="sm">
              📍 Địa điểm
            </Button>
            <Button variant="outline" size="sm">
              ⭐ Đánh giá
            </Button>
          </div>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Đăng Bài
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default PostForm;

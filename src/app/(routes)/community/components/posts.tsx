import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Heart, MessageCircle, Share2, Star } from "lucide-react";

type PostProps = {
  id: number;
  author: string;
  avatar: string;
  time: string;
  title: string;
  content: string;
  images: string[];
  likes: number;
  comments: number;
  rating: number;
  tags: string[];
};

const Posts = ({ posts }: { posts: PostProps[] }) => {
  return (
    <div className="space-y-8">
      {posts.map((post) => (
        <Card key={post.id} className="overflow-hidden shadow-elegant">
          {/* Post Header */}
          <div className="p-6 border-b">
            <div className="flex items-center gap-3 mb-4">
              <Avatar>
                <AvatarFallback>{post.avatar}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground">{post.author}</h4>
                <p className="text-sm text-muted-foreground">{post.time}</p>
              </div>
              <div className="flex items-center">
                {[...Array(post.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 text-vietnamese-gold fill-vietnamese-gold"
                  />
                ))}
              </div>
            </div>

            <h3 className="text-lg font-bold text-foreground mb-2">
              {post.title}
            </h3>
            <p className="text-muted-foreground mb-4">{post.content}</p>

            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="bg-vietnamese-gold"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Post Images */}
          {post.images.length > 0 && (
            <div className="grid grid-cols-2 gap-2 p-4">
              {post.images.map((image, idx) => (
                <div
                  key={idx}
                  className="aspect-video bg-muted rounded-lg flex items-center justify-center"
                >
                  <span className="text-muted-foreground">Ảnh món ăn</span>
                </div>
              ))}
            </div>
          )}

          {/* Post Actions */}
          <div className="p-6 border-t bg-muted/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-red-500"
                >
                  <Heart className="mr-1 h-4 w-4" />
                  {post.likes}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-primary"
                >
                  <MessageCircle className="mr-1 h-4 w-4" />
                  {post.comments}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-primary"
                >
                  <Share2 className="mr-1 h-4 w-4" />
                  Chia sẻ
                </Button>
              </div>
              <Button variant="outline" size="sm">
                Xem Chi Tiết
              </Button>
            </div>
          </div>
        </Card>
      ))}

      {/* Load More */}
      <div className="text-center">
        <Button variant="outline" size="lg">
          Xem Thêm Bài Viết
        </Button>
      </div>
    </div>
  );
};

export default Posts;

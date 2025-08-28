import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserPlus, LogIn } from "lucide-react";
import Login from "./components/login";
import Register from "./components/register";

const AuthPage = () => {
  return (
    <main className="h-full">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="login" className="flex items-center gap-2">
                <LogIn className="h-4 w-4" />
                Đăng Nhập
              </TabsTrigger>
              <TabsTrigger value="register" className="flex items-center gap-2">
                <UserPlus className="h-4 w-4" />
                Đăng Ký
              </TabsTrigger>
            </TabsList>

            {/* Login Form */}
            <TabsContent value="login" className="">
              <Login />
            </TabsContent>

            {/* Register Form */}
            <TabsContent value="register" className="">
              <Register />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </main>
  );
};

export default AuthPage;

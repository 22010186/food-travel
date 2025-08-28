"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Search, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import Logo from "./logo";
import { usePathname } from "next/navigation";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    { label: "Khám Phá", labelEn: "Explore", href: "/explore" },
    { label: "Nhà Hàng", labelEn: "Restaurants", href: "/restaurants" },
    { label: "Food Tour", labelEn: "Food Tour", href: "/food-tour" },
    { label: "Cộng Đồng", labelEn: "Community", href: "/community" },
    { label: "Về Chúng Tôi", labelEn: "About", href: "/about" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-lg shadow-warm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Logo />

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`${
                  pathname === item.href && "text-vietnamese-gold underline"
                } hover:text-vietnamese-gold hover:underline transition-colors duration-200 group`}
              >
                <span className="font-medium">{item.label}</span>
                <span className="block text-xs text-muted-foreground group-hover:text-primary/70 transition-colors">
                  {item.labelEn}
                </span>
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Globe className="h-4 w-4" />
            </Button>
            <Button
              size="lg"
              className="bg-green-400 hover:bg-green-400 hover:text-black"
              asChild
            >
              <a href="/auth">Đăng Nhập</a>
            </Button>
            <Button
              size="lg"
              className="bg-(image:--gradient-sunset) hover:text-black"
              asChild
            >
              <a href="/contact">Liên Hệ</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={cn(
            "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          )}
        >
          <div className="py-4 space-y-4 border-t">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block text-foreground hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <span className="font-medium">{item.label}</span>
                <span className="block text-sm text-muted-foreground">
                  {item.labelEn}
                </span>
              </a>
            ))}
            <div className="flex gap-2 pt-4">
              <Button size="sm" className="flex-1" asChild>
                <a href="/auth">Đăng Nhập</a>
              </Button>
              <Button size="sm" className="flex-1" asChild>
                <a href="/contact">Liên Hệ</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

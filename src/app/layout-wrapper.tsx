"use client";

import Footer from "@/components/footer";
import Navigation from "@/components/navigation";
import { usePathname } from "next/navigation";

const LayoutWrapper = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();

  return (
    <>
      {pathname != "/auth" ? (
        <div className="min-h-screen">
          <Navigation />
          {children}
          <Footer />
        </div>
      ) : (
        <div className="flex items-center justify-center max-h-screen overflow-hidden">
          <div className="w-full md:w-1/2">{children}</div>
          <div className="relative max-md:hidden md:w-1/2 h-screen flex items-center justify-center">
            <img
              src="/images/vietnam-market.jpg"
              alt="vietnam market"
              className="size-full"
            />

            <div className="right absolute inset-0 opacity-30"></div>
            <p className="max-w-2xl absolute text-3xl font-black text-white">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos vel
              aut deleniti impedit ipsum natus velit quaerat facilis nam
              pariatur recusandae ex voluptatibus iste reiciendis voluptatum
              laborum unde, cumque similique.
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default LayoutWrapper;

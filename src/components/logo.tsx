"use client";

import { useRouter } from "next/navigation";

interface ClassProps {
  className?: string;
}

const Logo = ({ className }: ClassProps) => {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push("/")}
      className="flex items-center space-x-2 cursor-pointer group transition-all"
    >
      <div className="size-12 bg-(image:--gradient-sunset) rounded-lg flex items-center justify-center group-hover:rotate-12 duration-300">
        <span className="text-white font-bold text-sm">VNF</span>
      </div>
      <p
        className={`${className} flex flex-col text-xl font-bold bg-clip-text text-transparent bg-(image:--gradient-sunset) dark:hover:text-gray-200 duration-300`}
      >
        <span>FoodTravel</span>
        <span className="text-sm font-light text-muted-foreground">
          Ẩm Thực Việt
        </span>
      </p>
    </div>
  );
};

export default Logo;

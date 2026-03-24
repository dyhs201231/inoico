"use client";

import { useResolvedTheme } from "@/app/hooks/use-resolved-theme";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Matching() {
  const [isVisible, setIsVisible] = useState(true);
  const { isDark, mounted } = useResolvedTheme();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible || !mounted) {
    return null;
  }

  return (
    <div className="row center bg-background fixed inset-0 z-50 h-screen w-screen">
      <div className="relative">
        <Image
          src={
            isDark ? "/images/dark_ver_matching.svg" : "/images/matching.svg"
          }
          alt="loading"
          width={230}
          height={50}
          priority
        />
      </div>
    </div>
  );
}

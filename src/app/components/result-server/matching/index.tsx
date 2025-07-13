"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Matching() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="row center bg-opacity-90 fixed inset-0 z-50 bg-white">
      <div className="relative">
        <Image
          src="/images/matching.png"
          alt="loading"
          width={230}
          height={50}
          priority
        />
      </div>
    </div>
  );
}

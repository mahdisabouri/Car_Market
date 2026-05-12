"use client";

import { useState, useEffect } from "react";
import { cn } from "@/../lib/utils";

export function Loader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHidden(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-0 bg-[#0a0a0a] z-[10000] flex items-center justify-center transition-opacity duration-800",
        hidden && "opacity-0 pointer-events-none"
      )}
    >
      <div className="text-2xl font-extralight tracking-[1em] animate-pulse">
        AUTONOVA
      </div>
    </div>
  );
}
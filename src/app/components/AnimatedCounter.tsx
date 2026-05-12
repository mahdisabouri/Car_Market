"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "@/../lib/hooks/useInView";

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({ 
  target, 
  decimals = 0, 
  duration = 2000,
  className 
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function (ease-out)
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentCount = easeOut * target;
      
      setCount(currentCount);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, target, duration]);

  return (
    <span ref={ref} className={className}>
      {count.toFixed(decimals)}
    </span>
  );
}
"use client";

import { useRef, useEffect } from "react";
import { specifications } from "@/../data/specs";
import { AnimatedCounter } from "@/app/components/AnimatedCounter";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Specifications() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: imageRef.current,
        start: "top 70%",
        onEnter: () => {
          gsap.to(imageRef.current, {
            clipPath: "inset(0 0 0 0)",
            duration: 1.2,
            ease: "power3.inOut",
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-8 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/10 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div ref={imageRef} className="relative h-[600px]" style={{ clipPath: "inset(0 100% 0 0)" }}>
              <Image
                src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1000&auto=format&fit=crop"
                alt="Interior"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                unoptimized
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 border border-white/10" />
          </div>

          <div className="lg:pl-12">
            <p className="text-sm tracking-[0.3em] text-gray-500 mb-4">PERFORMANCE</p>
            <h2 className="text-4xl md:text-5xl font-light mb-12">
              Technical
              <br />
              Specifications
            </h2>

            <div className="space-y-12">
              {specifications.map((spec, index) => (
                <SpecItem key={spec.label} spec={spec} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SpecItem({ spec, index }: { spec: typeof specifications[0]; index: number }) {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ScrollTrigger.create({
      trigger: lineRef.current,
      start: "top 80%",
      onEnter: () => {
        setTimeout(() => {
          if (lineRef.current) {
            lineRef.current.style.width = "100%";
          }
        }, index * 200);
      },
    });
  }, [index]);

  return (
    <div className="spec-item border-b border-white/10 pb-8">
      <div className="flex justify-between items-end mb-2">
        <span className="text-gray-400 text-sm tracking-widest">{spec.label}</span>
        <span className="text-3xl font-light tabular-nums">
          <AnimatedCounter target={spec.value} decimals={spec.decimals || 0} />
        </span>
      </div>
      <div className="w-full h-[1px] bg-white/20 relative overflow-hidden">
        <div ref={lineRef} className="absolute inset-y-0 left-0 bg-white transition-all duration-1000" style={{ width: 0 }} />
      </div>
      <span className="text-xs text-gray-500 mt-2 block">{spec.unit}</span>
    </div>
  );
}
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MagneticButton } from "@/app/components/MagneticButton";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 1.5 });
      
      tl.fromTo(subtitleRef.current,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power4.out" }
      )
      .fromTo(titleRef.current,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power4.out" },
        "-=0.6"
      )
      .fromTo(descRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
        "-=0.6"
      )
      .fromTo(ctaRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1, ease: "power3.out" },
        "-=0.4"
      )
      .fromTo(scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1 },
        "-=0.2"
      );

      gsap.to(bgRef.current, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen w-full overflow-hidden">
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <Image
          src="https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2070&auto=format&fit=crop"
          alt="Luxury Car"
          fill
          priority
          className="object-cover scale-110"
          sizes="100vw"
          unoptimized
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 gradient-overlay" />
      </div>

      <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-16 max-w-7xl mx-auto">
        <div className="overflow-hidden mb-4">
          <p ref={subtitleRef} className="text-sm md:text-base tracking-[0.5em] text-gray-300">
            THE FUTURE OF MOBILITY
          </p>
        </div>

        <div className="overflow-hidden mb-8">
          <h1 ref={titleRef} className="text-5xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-none">
            SHEER
            <br />
            <span className="font-serif italic font-light">Driving</span>
            <br />
            PLEASURE
          </h1>
        </div>

        <div className="overflow-hidden">
          <p ref={descRef} className="max-w-md text-gray-300 text-sm md:text-base leading-relaxed">
            Experience the pinnacle of automotive engineering. Where precision meets
            passion, and every journey becomes an extraordinary adventure.
          </p>
        </div>

        <div ref={ctaRef} className="mt-12 flex gap-6">
          <MagneticButton variant="primary">EXPLORE MODELS</MagneticButton>
          
          <button className="flex items-center gap-3 text-sm tracking-widest group magnetic-btn" data-cursor="hover">
            <span>WATCH FILM</span>
            <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </button>
        </div>
      </div>

      <div ref={scrollIndicatorRef} className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] tracking-[0.3em] text-gray-400">SCROLL</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
}
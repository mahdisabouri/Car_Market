"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Innovation() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      textRefs.current.forEach((el, i) => {
        gsap.from(el, {
          y: 50,
          opacity: 0,
          duration: 1,
          delay: i * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !textRefs.current.includes(el)) {
      textRefs.current.push(el);
    }
  };

  return (
    <section ref={sectionRef} id="innovation" className="relative h-[80vh] overflow-hidden flex items-center justify-center">
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <Image
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000&auto=format&fit=crop"
          alt="Innovation"
          fill
          className="object-cover scale-110"
          sizes="100vw"
          unoptimized
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 text-center px-8 max-w-4xl mx-auto">
        <div ref={addToRefs}>
          <p className="text-sm tracking-[0.5em] text-gray-300 mb-6">INNOVATION</p>
        </div>
        <div ref={addToRefs}>
          <h2 className="text-4xl md:text-7xl font-light mb-8 leading-tight">
            Engineering
            <br />
            <span className="font-serif italic">Excellence</span>
          </h2>
        </div>
        <div ref={addToRefs}>
          <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Every curve, every line, every detail is meticulously crafted to deliver
            not just a vehicle, but an experience that transcends the ordinary.
          </p>
        </div>
      </div>
    </section>
  );
}
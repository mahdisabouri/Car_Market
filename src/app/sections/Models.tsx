"use client";

import { useRef } from "react";
import { carModels } from "@/../data/models";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Models() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Line draw animation
      ScrollTrigger.create({
        trigger: lineRef.current,
        start: "top 80%",
        onEnter: () => {
          gsap.to(lineRef.current, { width: "100%", duration: 1.5, ease: "power3.out" });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="models" className="relative py-32 px-8 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div>
            <p className="text-sm tracking-[0.3em] text-gray-500 mb-4">THE COLLECTION</p>
            <h2 className="text-4xl md:text-6xl font-light tracking-tight">
              SELECT YOUR
              <br />
              <span className="font-serif italic">Masterpiece</span>
            </h2>
          </div>
          <div className="mt-6 md:mt-0 w-32">
            <div ref={lineRef} className="h-[1px] bg-gray-700 w-0" />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {carModels.map((model, index) => (
            <ModelCard key={model.id} model={model} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ModelCard({ model, index }: { model: typeof carModels[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(1000px) rotateX(0) rotateY(0)";
    }
  };

  return (
    <div
      ref={cardRef}
      className={`group relative overflow-hidden cursor-pointer transition-transform duration-300 ease-out ${
        index === 1 ? "md:mt-16" : ""
      }`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="hover"
    >
      <div className="aspect-[3/4] overflow-hidden relative">
        <Image
          src={model.image}
          alt={model.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
        
        <div className="absolute bottom-0 left-0 p-8 w-full transform translate-z-20">
          <p className="text-xs tracking-[0.3em] text-gray-400 mb-2">{model.category}</p>
          <h3 className="text-2xl font-light mb-4">{model.name}</h3>
          <div className="flex justify-between items-end transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <span className="text-sm text-gray-300">{model.price}</span>
            <span className="text-xs tracking-widest border-b border-white pb-1">CONFIGURE</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Add useEffect import
import { useEffect } from "react";
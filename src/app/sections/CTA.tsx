import Image from "next/image";
import { MagneticButton } from "@/app/components/MagneticButton";

export function CTA() {
  return (
    <section className="relative py-32 px-8 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=2000&auto=format&fit=crop"
          alt="CTA Background"
          fill
          className="object-cover opacity-30"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-7xl font-light mb-8 leading-tight">
          Begin Your
          <br />
          <span className="font-serif italic">Journey</span>
        </h2>
        <p className="text-gray-400 mb-12 max-w-xl mx-auto">
          Join the exclusive circle of AUTONOVA enthusiasts. Experience automotive
          perfection firsthand.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <MagneticButton variant="primary">SCHEDULE TEST DRIVE</MagneticButton>
          <MagneticButton variant="outline">DOWNLOAD BROCHURE</MagneticButton>
        </div>
      </div>
    </section>
  );
}
import { Hero } from "@/app/sections/Hero";
import { Models } from "@/app/sections/Models";
import { Innovation } from "@/app/sections/Innovation";
import { Specifications } from "@/app/sections/Specifications";
import { Experience } from "@/app/sections/Experience";
import { CTA } from "@/app/sections/CTA";
import { Footer } from "@/app/sections/Footer";
import { Loader } from "@/app/components/Loader";

export default function Home() {
  return (
    <>
      <Loader />
      <main>
        <Hero />
        <Models />
        <Innovation />
        <Specifications />
        <Experience />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
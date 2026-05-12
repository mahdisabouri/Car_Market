"use client";

import { useState, useEffect } from "react";
import { cn } from "@/../lib/utils";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { href: "#models", label: "MODELS" },
  { href: "#innovation", label: "INNOVATION" },
  { href: "#experience", label: "EXPERIENCE" },
  { href: "#contact", label: "CONTACT" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={cn(
          "fixed w-full z-50 transition-all duration-500 py-6 px-8 mix-blend-difference",
          scrolled && "glass-dark py-4"
        )}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link 
            href="/" 
            className="text-2xl font-bold tracking-[0.3em] magnetic-btn"
            data-cursor="hover"
          >
            AUTONOVA
          </Link>

          <div className="hidden md:flex space-x-12 text-sm tracking-widest font-light">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link relative overflow-hidden group"
                data-cursor="hover"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-400" />
              </Link>
            ))}
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-cursor="hover"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 bg-black z-40 flex items-center justify-center transition-transform duration-500 md:hidden",
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col space-y-8 text-center text-2xl tracking-widest font-light">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-gray-400 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
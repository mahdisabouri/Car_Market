import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
// import { CustomCursor } from "@/app/components/CustomCursor";
import { Navigation } from "@/app/components/Navigation";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "AUTONOVA | Premium Automotive Excellence",
  description: "Experience the pinnacle of automotive engineering. Where precision meets passion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${montserrat.variable} ${playfair.variable} font-sans`}>
        <div className="noise" />
        {/* <CustomCursor /> */}
        <Navigation />
        {children}
      </body>
    </html>
  );
}
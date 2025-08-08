import { Geist, Geist_Mono } from "next/font/google";
import Hero from "@/components/hero";
import ServicesTabs from "@/components/ServicesTabs";
import WhoWeAreSection from "@/components/WhoWeAreSection";
import RootsSection from "@/components/RootsSection";
import WhatWeDo from "@/components/WhatWeDo";
import OurWork from "@/components/ourWork";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div className="font-sans">
      <Hero />
      <ServicesTabs />
      <WhoWeAreSection />
      <RootsSection />
      <WhatWeDo />
      <OurWork />
      <ContactSection />
      <Footer />
    </div>
  );
}

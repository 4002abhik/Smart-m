"use client";

import Lenis from "@/components/shared/lenis";
import { LabIntro } from "@/components/story/intro";
import { HeroParallax } from "@/components/widgets/Hero";
import SponsorCarousel from "@/components/ui/sponsors";
import MapSection from "@/components/ui/mapsection";
import { Team } from "@/components/ui/smfteam";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { orbitronFont } from "@/lib/fonts";

const images = [
  { alt: "SMF Event Image 1", src: "/Aryabhatta.png" },
  { alt: "SMF Event Image 2", src: "/2.png" },
  { alt: "SMF Event Image 3", src: "/3.png" },
  { alt: "SMF Event Image 4", src: "/4.png" },
  { alt: "SMF Event Image 5", src: "/5.png" },
  { alt: "SMF Event Image 6", src: "/6.png" },
  { alt: "SMF Event Image 7", src: "/7.png" },
  { alt: "SMF Event Image 8", src: "/8.png" },
  { alt: "SMF Event Image 9", src: "/9.png" },
  { alt: "SMF Event Image 10", src: "/10.png" },
  { alt: "SMF Event Image 11", src: "/11.png" },
  { alt: "SMF Event Image 12", src: "/12.png" },
  { alt: "SMF Event Image 13", src: "/13.png" },
  { alt: "SMF Event Image 14", src: "/14.png" },
  { alt: "SMF Event Image 15", src: "/15.png" },
  { alt: "SMF Event Image 16", src: "/16.png" },
];

export default function Home() {
  const registerFormLink = "https://forms.gle/WGzAWP7i4f4G3y6C8";

  return (
    <main className="flex min-h-screen flex-1 flex-col py-0 pt-4 sm:pt-8 md:pt-12 lg:pt-16 pb-8 sm:pb-16 md:pb-20 lg:pb-24 font-orbitron overflow-x-hidden">
      <Lenis>
        {/* Hero Section */}
        <div className="w-full">
          <HeroParallax images={images} />
        </div>

        {/* Intro Section with proper spacing */}
        <div className="w-full px-4 sm:px-6 md:px-8">
          <LabIntro />
        </div>

        {/* Mobile/Tablet Action Buttons */}
        <div className="flex justify-center mt-6 sm:mt-8 mb-6 sm:mb-8 px-4 lg:hidden">
          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md sm:max-w-none">
            <Button
              asChild
              className={cn(
                "px-6 sm:px-8 py-3 text-sm sm:text-base font-semibold rounded-[1rem] w-full sm:w-auto sm:min-w-[140px]",
                "bg-transparent text-white border-2 border-[#001f4d] hover:bg-[#001f4d]/20 hover:border-[#000d26]",
                "shadow-[0_0_10px_2px_rgba(0,31,77,0.3)] hover:shadow-[0_0_20px_4px_rgba(0,31,77,0.6)]",
                "transition-all duration-300 hover:scale-105 active:scale-95",
                orbitronFont.className
              )}
            >
              <Link href="/events">Events</Link>
            </Button>
            <Button
              asChild
              className={cn(
                "px-6 sm:px-8 py-3 text-sm sm:text-base font-semibold rounded-[1rem] border-2 border-transparent w-full sm:w-auto sm:min-w-[140px]",
                "bg-[#001f4d] text-white hover:bg-[#000d26] hover:border-[#4da6ff]",
                "shadow-[0_0_10px_2px_rgba(255,255,255,0.3)] hover:shadow-[0_0_20px_4px_rgba(255,255,255,0.6)]",
                "transition-all duration-300 hover:scale-105 active:scale-95",
                orbitronFont.className
              )}
            >
              <Link
                href={registerFormLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Register Now
              </Link>
            </Button>
          </div>
        </div>

        {/* Responsive Spacer */}
        <div className="mt-8 sm:mt-12 md:mt-16 lg:mt-20" />

        {/* Sponsors Section with container */}
        <div className="w-full px-2 sm:px-4 md:px-6">
          <SponsorCarousel />
        </div>

        {/* Team Section with proper spacing */}
        <div className="w-full px-4 sm:px-6 md:px-8 mt-8 sm:mt-12 md:mt-16">
          <Team />
        </div>

        {/* Map Section with container */}
        <div className="w-full px-4 sm:px-6 md:px-8 mt-8 sm:mt-12 md:mt-16">
          <MapSection />
        </div>

        {/* Bottom spacing for mobile navigation */}
        <div className="h-4 sm:h-8" />
      </Lenis>
    </main>
  );
}

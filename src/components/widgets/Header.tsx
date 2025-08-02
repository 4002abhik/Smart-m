"use client";

import { orbitronFont } from "@/lib/fonts";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { HamburgerMenuIcon, Cross1Icon } from "@radix-ui/react-icons";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "home", href: "/" },
    { label: "events", href: "/events" },
    { label: "gallery", href: "/about" },
  ];

  const registerFormLink = "https://forms.gle/WGzAWP7i4f4G3y6C8";

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const MOBILE_NAV_HEIGHT = 68;

  return (
    <>
      <header className="fixed top-0 z-[9999] w-full flex justify-center pt-1 xs:pt-2 sm:pt-4 px-1 xs:px-2 sm:px-4">
        <nav
          className="relative w-full max-w-[99vw] xs:max-w-[98vw] sm:max-w-[95vw] md:max-w-6xl shadow backdrop-blur-xl bg-white/10 rounded-[20px] xs:rounded-[25px] sm:rounded-[50px] py-2 xs:py-3 sm:py-4 px-2 xs:px-3 sm:px-6 flex items-center justify-between"
          aria-label="Global"
        >
          <Link
            href="/"
            className="flex flex-col items-start leading-none justify-center flex-shrink-0 min-w-0"
            onClick={() => setIsOpen(false)}
          >
            <h1
              className={cn(
                "text-xs xs:text-sm sm:text-base md:text-xl text-white whitespace-nowrap",
                orbitronFont.className
              )}
            >
              SMF
            </h1>
            <span
              className={cn(
                "text-[#4da6ff] text-[10px] xs:text-xs sm:text-xs md:text-sm -mt-1 whitespace-nowrap",
                orbitronFont.className
              )}
            >
              2025
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6 lg:gap-10">
            {navItems.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                className={cn(
                  "capitalize no-underline text-white transition-colors duration-300 hover:text-[#4da6ff] text-sm lg:text-base whitespace-nowrap",
                  orbitronFont.className
                )}
              >
                {item.label}
              </a>
            ))}
            <Button
              asChild
              className={cn(
                "px-4 md:px-6 lg:px-8 py-2 lg:py-3 text-xs md:text-sm lg:text-lg font-semibold rounded-[1rem] whitespace-nowrap",
                "bg-[#001f4d] text-white hover:bg-[#000d26]",
                "shadow-[0_0_15px_4px_rgba(255,255,255,0.25)] hover:shadow-[0_0_25px_6px_rgba(255,255,255,0.4)]",
                "transition-all duration-300",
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

          <div className="md:hidden flex items-center">
            <Button
              type="button"
              size="icon"
              className="rounded-full bg-black/70 backdrop-blur-md border border-white/20 shadow-md w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 flex items-center justify-center flex-shrink-0 transition-all duration-200 hover:bg-black/80 active:scale-95"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation"
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <Cross1Icon className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-white" />
              ) : (
                <HamburgerMenuIcon className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 text-white" />
              )}
            </Button>
          </div>
        </nav>
      </header>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[9998] md:hidden"
            onClick={() => setIsOpen(false)}
          />

          <div
            className={cn(
              `fixed left-0 right-0 top-[${MOBILE_NAV_HEIGHT}px] w-full max-w-[100vw] overflow-x-hidden bg-black/95 backdrop-blur-lg border border-white/20 rounded-b-xl p-4 xs:p-5 sm:p-7 shadow-2xl z-[9999] md:hidden`
            )}
          >
            <div className="flex flex-col gap-3 xs:gap-4 sm:gap-6">
              {navItems.map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  className={cn(
                    "capitalize no-underline transition-colors duration-300 hover:text-blue-400 active:text-blue-300 text-sm xs:text-base sm:text-lg text-white text-center py-2 rounded-lg hover:bg-white/5 active:bg-white/10",
                    orbitronFont.className
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <Button
                asChild
                className={cn(
                  "px-4 xs:px-6 sm:px-8 py-3 xs:py-3 sm:py-4 text-xs xs:text-sm sm:text-base font-semibold rounded-[1rem] w-full mt-1 xs:mt-2",
                  "bg-[#001f4d] text-white hover:bg-[#000d26] active:bg-[#000a1a]",
                  "shadow-[0_0_15px_4px_rgba(255,255,255,0.25)] hover:shadow-[0_0_25px_6px_rgba(255,255,255,0.4)]",
                  "transition-all duration-300 active:scale-95",
                  orbitronFont.className
                )}
                onClick={() => setIsOpen(false)}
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
        </>
      )}
    </>
  );
}

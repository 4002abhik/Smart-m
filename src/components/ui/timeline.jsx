"use client";

import { orbitronFont } from "@/lib/fonts";
import { motion } from "framer-motion";
import { ChevronRightIcon } from "@radix-ui/react-icons";
import { useRouter } from "next/navigation";

const timelineData = [
  { title: "Maker's Workshop", date: "5th September, 2025", location: "IEM" },
  { title: "Project XPO", date: "6th - 7th September, 2025", location: "IEM" },
  { title: "Think-a-thon", date: "6th September, 2025", location: "IEM" },
  { title: "CTRL+ Play", date: "6th September, 2025", location: "IEM" },
  { title: "Artisans Alley", date: "6th September, 2025", location: "IEM" },
  { title: "The LEGO Land -Up", date: "6th September, 2025", location: "IEM" },
  { title: "Reelvolution", date: "6th-7th September, 2025", location: "IEM" },
  {
    title: "Smart Make-a-thon",
    date: "6th-7th September, 2025",
    location: "IEM",
  },
  {
    title: "Smart Power Talk",
    date: "6th-7th September, 2025",
    location: "IEM",
  },
  { title: "Visual Vortex", date: "6th-7th September, 2025", location: "IEM" },
  { title: "Flavour Fiesta", date: "6th-7th September, 2025", location: "IEM" },
  { title: "The Virtual Arena", date: "7th September, 2025", location: "IEM" },
];

export default function Timeline() {
  const router = useRouter();

  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden mt-12 sm:mt-16 md:mt-20 lg:mt-24">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-10 lg:px-12">
        <div className="space-y-6 sm:space-y-8 md:space-y-10 lg:space-y-14">
          {timelineData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.01, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 14,
                delay: index * 0.04,
              }}
              viewport={{ once: true, amount: 0.3 }}
              className="group relative max-w-3xl mx-auto w-full border-b border-white/20 py-4 sm:py-6 md:py-8 px-4 sm:px-6 cursor-pointer transition-all duration-300 rounded-lg sm:rounded-xl
                hover:shadow-[0_0_15px_rgba(0,191,255,0.4)] sm:hover:shadow-[0_0_25px_rgba(0,191,255,0.6)]
                hover:bg-gradient-to-r hover:from-[#001F3F]/40 hover:to-[#00bfff]/10
                active:scale-95 touch-manipulation"
              onClick={() => router.push("/register")}
            >
              <div className="flex items-start sm:items-center justify-between gap-3 sm:gap-4 w-full min-w-0">
                <div className="flex-1 min-w-0 overflow-hidden">
                  <h3
                    className={`
                      text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold text-white 
                      drop-shadow-[0_0_4px_rgba(0,191,255,0.4)] sm:drop-shadow-[0_0_8px_rgba(0,191,255,0.4)]
                      transition duration-300 ease-in-out
                      group-hover:text-[#00bfff]
                      group-hover:drop-shadow-[0_0_12px_#00bfff] sm:group-hover:drop-shadow-[0_0_20px_#00bfff]
                      leading-tight break-words overflow-wrap break-normal
                      ${orbitronFont.className}
                    `}
                  >
                    {item.title}
                  </h3>
                  <div className="mt-2 space-y-1 w-full">
                    {item.description && (
                      <p className="text-white/70 text-sm sm:text-base md:text-lg leading-relaxed break-words">
                        {item.description}
                      </p>
                    )}
                    <div className="text-white/40 text-xs sm:text-sm md:text-base flex flex-wrap items-center gap-1">
                      <span className="break-words">{item.date}</span>
                      <span className="hidden sm:inline">•</span>
                      <span className="break-words">{item.location}</span>
                    </div>
                  </div>
                </div>
                <motion.div
                  whileHover={{ scale: 1.0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="flex-shrink-0 self-center"
                >
                  <ChevronRightIcon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white/50 group-hover:text-[#00bfff] transition-colors duration-300" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="h-6 sm:h-8 md:h-12" />
      </div>

      <style jsx global>{`
        *,
        *::before,
        *::after {
          box-sizing: border-box;
        }
        html,
        body {
          margin: 0;
          padding: 0;
          max-width: 100vw;
          overflow-x: hidden;
        }
      `}</style>
    </div>
  );
}

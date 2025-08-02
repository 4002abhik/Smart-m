import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { BackgroundGradient } from "./background-gradient";
import Link from "next/link";

interface EventCardProps {
  id: number;
  name: string;
  description: string;
  category: string;
}

export const EventCard: React.FC<EventCardProps> = ({
  id,
  name,
  description,
  category,
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={`/events/${category}/event/${id}`}
      className="block focus:outline-none"
      tabIndex={0}
      aria-label={`View details for event: ${name}`}
    >
      <div
        className={cn(
          "rounded-[22px] w-80 h-96 sm:w-72 p-4 sm:p-10 bg-zinc-900 cursor-pointer relative overflow-hidden transition-transform group",
          hovered && "ring-2 ring-blue-400 ring-offset-2 scale-105"
        )}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <BackgroundGradient className="absolute inset-0 -z-10 rounded-[22px]" />
        <div
          className={cn(
            "absolute inset-0 bg-center bg-cover opacity-50 transition-all duration-200 w-full h-full",
            hovered ? "blur-none scale-110" : "blur-sm grayscale"
          )}
          style={{
            backgroundImage: `url('/Categories/Mega.jpg')`,
          }}
        />
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black bg-opacity-20 rounded-[22px] pointer-events-none" />
        {/* Card content */}
        <div className="relative z-10 flex flex-col justify-center items-center text-center h-full">
          <h2 className="text-white text-lg font-bold mb-2">{name}</h2>
          <p className="text-white text-opacity-80 text-sm">{description}</p>
        </div>
      </div>
    </Link>
  );
};

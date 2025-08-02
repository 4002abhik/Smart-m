import { useEffect, useRef, useState } from "react";

export const isClient = typeof window !== "undefined";

const CALL_THRESHOLD_MS = 0;

interface ViewportSize {
  width: number;
  height: number;
  aspect: number;
}

interface UseViewportSizeOptions {
  callThreshold?: number;
}

export const useViewportSize = ({
  callThreshold = CALL_THRESHOLD_MS,
}: UseViewportSizeOptions = {}): ViewportSize => {
  const resizeTimeout = useRef<NodeJS.Timeout | null>(null);

  // Initialize with proper fallback values
  const [windowSize, setWindowSize] = useState<ViewportSize>(() => {
    if (isClient) {
      return {
        width: window.innerWidth,
        height: window.innerHeight,
        aspect: window.innerWidth / window.innerHeight,
      };
    }
    // Safe fallback values for SSR
    return {
      width: 1920,
      height: 1080,
      aspect: 1920 / 1080,
    };
  });

  useEffect(() => {
    // Early return if not on client
    if (!isClient) return;

    const handleResize = () => {
      if (resizeTimeout.current) {
        clearTimeout(resizeTimeout.current);
      }

      resizeTimeout.current = setTimeout(() => {
        const width = window.innerWidth;
        const height = window.innerHeight;

        setWindowSize({
          width,
          height,
          aspect: height > 0 ? width / height : 1, // Prevent division by zero
        });
      }, callThreshold);
    };

    // Add event listener
    window.addEventListener("resize", handleResize, { passive: true });

    // Call once to set initial size (important for SSR hydration)
    handleResize();

    // Cleanup function
    return () => {
      window.removeEventListener("resize", handleResize);

      if (resizeTimeout.current) {
        clearTimeout(resizeTimeout.current);
      }
    };
  }, [callThreshold]);

  return windowSize;
};

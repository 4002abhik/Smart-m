"use client";

import React, { useState, useEffect } from "react";
import Loader from "./loader";

export default function AppWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    // Apply overflow-x fix to prevent horizontal scroll
    document.body.style.overflowX = "hidden";

    // Optional cleanup: reset on unmount
    return () => {
      document.body.style.removeProperty("overflowX");
    };
  }, []);

  useEffect(() => {
    // Detect navigation type
    let navType = "navigate";
    const navEntries = performance.getEntriesByType(
      "navigation"
    ) as PerformanceNavigationTiming[];

    if (navEntries && navEntries.length > 0) {
      navType = navEntries[0].type;
    } else if ((performance as any).navigation) {
      const legacyNav = (performance as any).navigation.type;
      navType = legacyNav === 1 ? "reload" : "navigate";
    }

    if (
      (navType === "reload" || navType === "navigate") &&
      !sessionStorage.getItem("loaderPlayed")
    ) {
      setShowLoader(true);
    }
  }, []);

  const handleFinish = () => {
    sessionStorage.setItem("loaderPlayed", "true");
    setShowLoader(false);
  };

  return <>{showLoader ? <Loader onFinish={handleFinish} /> : children}</>;
}

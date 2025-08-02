import "@/app/globals.css";
import AppWrapper from "@/components/widgets/AppWrapper";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { orbitronFont } from "@/lib/fonts";
import { Header } from "@/components/widgets/Header";
import Footer from "@/components/widgets/Footer";
import { StarsCanvas } from "@/components/ui/Stars";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Smart Maker Festival 2025",
  description: "Smart Maker Festival 2025",
  icons: { icon: "/coming.png" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="overflow-x-hidden max-w-[100vw]">
      <body
        className={cn(
          "bg-background font-sans antialiased w-full max-w-[100vw] overflow-x-hidden relative",
          inter.variable,
          orbitronFont.variable
        )}
      >
        <StarsCanvas />
        <AppWrapper>
          <Header />
          {children}
          <Footer />
        </AppWrapper>
      </body>
    </html>
  );
}

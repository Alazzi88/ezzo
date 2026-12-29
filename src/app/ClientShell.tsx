"use client";

import "./globals.css";
import ScrollToTop from "@/components/ScrollToTop";
import StoreFloat from "@/components/StoreFloat";
import OfferBar from "@/components/OfferBar";
import Header from "@/components/header";
import { Providers } from "@/app/providers";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import ScriptLoader from "@/components/ScriptLoader";
import CookieConsent from "@/components/CookieConsent";
import PageTransition from "@/components/animations/PageTransition";
import ScrollProgress from "@/components/animations/ScrollProgress";
import { DotPattern } from "@/components/magicui/dot-pattern";
import { LazyMotion, domMax, MotionConfig } from "framer-motion";

// Lazy load below-fold components
const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });

export default function ClientShell({ children }: { children: React.ReactNode }) {
  // Wasel pages stand alone: no store menu, footer, ads or tracking.
  const pathname = usePathname();
  if (pathname === "/wasel" || pathname.startsWith("/wasel/")) {
    return <main className="min-h-screen text-gray-100">{children}</main>;
  }

  return (
    <>
      <ScriptLoader />
        <LazyMotion features={domMax}>
          <MotionConfig reducedMotion="user">
            <div className="relative flex min-h-screen flex-col overflow-hidden text-gray-100">

              {/* Background */}
              <div className="pointer-events-none fixed inset-0 -z-10">
                <DotPattern className="[mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
                <div className="absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-orange-500/15 blur-[110px]" />
              </div>
              <ScrollProgress />
              {/*  */}
              <Providers>
                <Header />
                <main className="relative z-10 flex-grow pt-24 sm:pt-28 pb-24">
                  <OfferBar />
                  <PageTransition>{children}</PageTransition>
                </main>
                <Footer />
              </Providers>

              <ScrollToTop />
              <StoreFloat />
              <CookieConsent />
            </div>
          </MotionConfig>
        </LazyMotion>
    </>
  );
}

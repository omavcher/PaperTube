"use client";

import { useState, useEffect } from "react";
import HomePortal from "@/components/HomePortal";
import PricingShowcase from "@/components/PricingShowcase";
import LeaderboardStreakSection from "@/components/LeaderboardStreakSection";
import ToolsGlimpse from "@/components/ToolsGlimpse";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { FAQAccordion } from "@/components/FAQAccordion";
import Footer from "@/components/Footer";

export default function HomeClient({ region }: { region?: string }) {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const syncAuth = () => {
      const userData = localStorage.getItem("user");
      if (userData) {
        try {
          setUser(JSON.parse(userData));
        } catch {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    syncAuth();
    window.addEventListener("auth-change", syncAuth);
    return () => window.removeEventListener("auth-change", syncAuth);
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-start py-2 bg-black text-white w-full max-w-full overflow-x-hidden">
      <main className="flex flex-1 flex-col items-center justify-center w-full max-w-full overflow-x-hidden">
        
        {/* Above fold — always eager */}
        <HomePortal region={region} user={user} />

        {/* Dynamic Leaderboard & Streak Strip */}
        <div className="w-full perf-section">
          <LeaderboardStreakSection />
        </div>

        {/* Tools (SSR-rendered for search engine discovery & internal linking) */}
        <div className="w-full perf-section">
          <ToolsGlimpse />
        </div>

        {/* Pricing Showcase (Eagerly rendered for instant visibility & SSR) */}
        <section id="pricing" className="w-full">
          <PricingShowcase region={region} />
        </section>

        {/* Testimonials (SSR-rendered) */}
        <div className="w-full max-w-6xl mx-auto px-6 py-16 border-t border-white/[0.04] mt-8">
          <TestimonialsCarousel region={region} />
        </div>

        {/* FAQ (SSR-rendered so FAQ HTML matches FAQPage JSON-LD schema) */}
        <div className="w-full perf-section px-6">
          <FAQAccordion region={region} />
        </div>

      </main>

      {/* Footer (SSR-rendered for search engines & instant navigation) */}
      <div className="w-full">
        <Footer />
      </div>
    </div>
  );
}

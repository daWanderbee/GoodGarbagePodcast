"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Hero } from "@/components/Hero";
import { LatestEpisode } from "@/components/LatestEpisode";
import { PartnerPyramid } from "@/components/PartnerPyramid";
import { ScrollingMarquee } from "@/components/ScrollingMarquee";
import { AboutPodcast } from "@/components/AboutPodcast";
import { PlatformLinks } from "@/components/PlatformLinks";
import { CollaborationCTA } from "@/components/CollaborationCTA";
import { NewsletterSection } from "@/components/NewsletterSection";
import { Footer } from "@/components/Footer";
import type { Episode } from "@/lib/feed";

export function HomeClient({ episodes }: { episodes: Episode[] }) {
  // Newest full episode, not the newest upload: The Dump and the monthly round-ups (ep 0)
  // are segments, and a segment on the "Latest Episode" card reads as the show's latest.
  const latest = episodes.find((e) => e.ep > 0) ?? episodes[0];
  const { scrollYProgress: rawScroll } = useScroll();

  // Create a smoothed scroll progress for parallax elements (inertia effect)
  const smoothScroll = useSpring(rawScroll, {
    stiffness: 80,
    damping: 40,
    restDelta: 0.001
  });

  return (
    <div className="bg-background relative">
      {/* 1. Hero Layer: fixed slide-over on every breakpoint — content scrolls up over it */}
      {/* svh, not vh: on a phone the browser toolbar covers the bottom of a 100vh box, and that
          is exactly where the hero plants stand. svh is the height that is always visible. */}
      <div className="fixed inset-0 h-svh w-full z-0 lg:pointer-events-none">
        <Hero
          rawScroll={rawScroll}
          smoothScroll={smoothScroll}
          latest={latest}
        />
      </div>

      {/* 2. Content Stack: starts one screen down, then slides over the fixed Hero */}
      <div className="relative z-10 mt-[100svh]">
        {/* The sections now slide directly over the fixed Hero */}
        <PartnerPyramid />
        <LatestEpisode latest={latest} />
        <ScrollingMarquee />
        <CollaborationCTA />
        <AboutPodcast />
        <NewsletterSection />
        <PlatformLinks />
        <Footer />
      </div>

      {/* Floating Glass Scroll Indicator (Premium Rail) */}
      <div className="fixed right-[4px] top-1/2 -translate-y-1/2 flex flex-col items-center gap-4 z-[100] group">
        {/* Progress Percentage - Subtle Reveal */}
        <motion.span 
          style={{ opacity: useTransform(rawScroll, [0, 0.05], [0, 0.6]) }}
          className="text-[9px] uppercase font-black tracking-widest text-[#038f90] rotate-90 origin-center mb-4 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
        >
          Progress
        </motion.span>

        <div className="relative h-48 w-[3px] bg-[#038f90]/5 backdrop-blur-sm rounded-full overflow-hidden border border-[#038f90]/5">
          {/* Static Track Background */}
          <div className="absolute inset-0 bg-[#038f90]/10" />
          
          {/* Animated Liquid Progress Fill */}
          <motion.div 
            style={{ 
              scaleY: rawScroll,
              backgroundColor: "#038f90"
            }}
            className="w-full h-full origin-top relative shadow-[0_0_15px_rgba(3,143,144,0.3)]"
          />
        </div>

        {/* Dynamic Marker Dot */}
        <motion.div
           style={{ opacity: useTransform(rawScroll, [0, 0.05], [0, 1]) }}
           className="w-1.5 h-1.5 rounded-full bg-[#038f90] shadow-[0_0_10px_rgba(3,143,144,0.5)]"
        />
      </div>
    </div>
  );
}

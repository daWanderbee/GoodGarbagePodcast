"use client";

import Image from "next/image";
import Link from "next/link";
import { PARTNERS } from "@/app/partners/PartnersClient";

// Twelve of the sixteen partner logos in rows of 5, 4 and 3, sitting
// first in the content stack so it is the first thing that slides up over the hero.
// Rows are picked by slug; anything left out still shows on /partners.
const ROWS = [
  ["notpla", "temperpack", "ecovative", "sway", "plastic-pollution-coalition"],
  ["canopy", "kelpi", "terracycle", "without"],
  ["atlantic-packaging", "alter-eco", "wincup"],
];
const bySlug = new Map(PARTNERS.map((p) => [p.slug, p]));

export function PartnerPyramid() {
  return (
    <section className="relative z-[20] bg-[#f2ede4] rounded-t-[40px] md:rounded-t-[80px] pt-16 md:pt-24">
      <div className="max-w-6xl mx-auto text-center px-6 md:px-12 pb-12 md:pb-16">
        <span className="block text-[11px] font-black uppercase tracking-[0.3em] text-[#038f90] mb-2">
          Building Together
        </span>
        <h2 className="text-3xl md:text-4xl font-serif text-[#038f90] tracking-tight mb-12">The Good Garbage Universe</h2>

        {/* Phones: the rows dissolve into one even grid of three; the 5-4-3 shape needs md+ width */}
        <div className="grid grid-cols-3 gap-x-4 gap-y-8 md:flex md:flex-col md:items-center md:gap-10">
          {ROWS.map((row, i) => (
            <div key={i} className="contents md:flex md:justify-center md:gap-x-14">
              {row.map((slug) => {
                const p = bySlug.get(slug)!;
                return (
                  <a key={slug} href={p.url} target="_blank" rel="noopener noreferrer" title={p.name}
                    className="relative block w-full h-12 md:w-40 md:h-16 opacity-80 hover:opacity-100 transition-opacity">
                    <Image src={`/images/partners/${slug}.png`} alt={`${p.name} logo`} fill sizes="160px" className="object-contain" />
                  </a>
                );
              })}
            </div>
          ))}
        </div>

        <Link href="/partners"
          className="inline-block mt-12 text-[11px] font-black uppercase tracking-[0.15em] text-[#038f90] hover:text-[#2b2353] transition-colors">
          Featured companies →
        </Link>
      </div>

      {/* Wave: Cream (#f2ede4) -> Mint (#d4eedf), into Latest Episode */}
      <svg className="w-full h-14 md:h-24 block" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,60 Q360,0 720,50 T1440,40 L1440,100 L0,100 Z" fill="#d4eedf" />
      </svg>
    </section>
  );
}

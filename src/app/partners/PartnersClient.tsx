"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Play, Sparkles } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Footer } from "@/components/Footer";
import { CollaborationCTA } from "@/components/CollaborationCTA";
import { watchUrl, type Episode } from "@/lib/feed";

// Logos in public/images/partners/<slug>.png are each organisation's own logo, recoloured to
// one flat GGP teal on transparent so sixteen different brand palettes read as one wall.
// `ep` is the show's episode number with someone from that organisation, looked up in the
// live feed so the link follows whatever video the feed has matched. Cradle to Cradle and
// Kelpi have not had an interview episode yet.
export const PARTNERS: { slug: string; name: string; url: string; blurb: string; ep?: number }[] = [
  { slug: "atlantic-packaging", name: "Atlantic Packaging", url: "https://www.atlanticpkg.com", ep: 88,
    blurb: "A US packaging company supplying equipment, materials and engineering to brands making the switch to sustainable packaging." },
  { slug: "cradle-to-cradle", name: "Cradle to Cradle", url: "https://c2ccertified.org",
    blurb: "The non-profit behind Cradle to Cradle Certified, the standard for products that are safe, circular and responsibly made." },
  { slug: "sway", name: "Sway", url: "https://swaythefuture.com", ep: 8,
    blurb: "Turns seaweed into home-compostable replacements for the thin plastic film used in everyday packaging." },
  { slug: "notpla", name: "Notpla", url: "https://www.notpla.com", ep: 55,
    blurb: "Makes plastic-free packaging from seaweed and plants for food service and e-commerce. Winner of the Earthshot Prize." },
  { slug: "terrasafe", name: "TerraSafe Materials", url: "https://www.terrasafematerials.com", ep: 78,
    blurb: "A materials platform layering natural building blocks into plastic-free barrier packaging." },
  { slug: "kelpi", name: "Kelpi", url: "https://www.kelpi.net",
    blurb: "Seaweed-based, fully bio-based packaging designed to perform as well as the plastic it replaces." },
  { slug: "wincup", name: "WinCup", url: "https://wincup.com", ep: 53,
    blurb: "Food-service cup and straw maker behind Phade, straws made from PHA that break down in soil and sea." },
  { slug: "without", name: "Without", url: "https://without.live", ep: 104,
    blurb: "A Pune start-up recycling the unrecyclable: chip packets and textile waste become eyewear, packaging and yarn." },
  { slug: "plastic-pollution-coalition", name: "Plastic Pollution Coalition", url: "https://www.plasticpollutioncoalition.org", ep: 85,
    blurb: "A global alliance of people, organisations and businesses working toward a world free of plastic pollution." },
  { slug: "zerocircle", name: "Zerocircle", url: "https://zerocircle.in", ep: 93,
    blurb: "Builds ocean-safe materials from seaweed that can stand in for plastic and break down safely in nature." },
  { slug: "alter-eco", name: "Alter Eco", url: "https://www.alterecofoods.com", ep: 86,
    blurb: "Organic, fair-trade chocolate, wrapped in compostable packaging." },
  { slug: "ecovative", name: "Ecovative", url: "https://ecovative.com", ep: 2,
    blurb: "Grows materials from mycelium, the root structure of mushrooms, starting with packaging that replaces plastic foam." },
  { slug: "usda", name: "USDA", url: "https://www.ars.usda.gov", ep: 81,
    blurb: "The US Department of Agriculture's research arm, whose bioproducts lab develops biopolymers from farm materials." },
  { slug: "canopy", name: "Canopy", url: "https://canopyplanet.org", ep: 10,
    blurb: "A non-profit protecting ancient and endangered forests by helping brands keep them out of paper, packaging and fabric." },
  { slug: "temperpack", name: "TemperPack", url: "https://www.temperpack.com", ep: 49,
    blurb: "Engineers plant-based, recyclable insulated packaging that replaces foam in cold-chain shipping." },
  { slug: "terracycle", name: "TerraCycle", url: "https://www.terracycle.com", ep: 28,
    blurb: "Recycles the hard-to-recycle, from cigarette butts to razors, through free programmes around the world." },
];

function PartnerCard({ partner, episode, index }: { partner: (typeof PARTNERS)[number]; episode?: Episode; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="flex flex-col rounded-[24px] bg-white p-8 h-full shadow-[0_20px_50px_-12px_rgba(0,0,0,0.06)] hover:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300"
    >
      <a href={partner.url} target="_blank" rel="noopener noreferrer" className="relative block h-20 mb-6">
        <Image src={`/images/partners/${partner.slug}.png`} alt={`${partner.name} logo`} fill sizes="320px" className="object-contain object-left" />
      </a>

      <h3 className="font-serif text-[22px] font-bold text-[#2b2353] leading-tight mb-2">{partner.name}</h3>
      <p className="font-sans text-[14px] leading-relaxed text-[#5e6679] mb-6 flex-1">{partner.blurb}</p>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <a
          href={partner.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.15em] text-[#038f90] hover:text-[#2b2353] transition-colors"
        >
          Visit site <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
        {episode && (
          <a
            href={watchUrl(episode)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.15em] text-[#5e6679] hover:text-[#2b2353] transition-colors"
          >
            <Play className="w-3.5 h-3.5 fill-current" strokeWidth={0} />
            Ep {episode.ep} · {episode.guest}
          </a>
        )}
      </div>
    </motion.article>
  );
}

export function PartnersClient({ episodes }: { episodes: Episode[] }) {
  const byEp = new Map(episodes.filter((e) => e.ep).map((e) => [e.ep, e]));

  return (
    <main className="min-h-screen overflow-x-hidden">
      <PageHero
        eyebrow="Building the Alternative"
        title="Our"
        accent="Partners"
        subtitle="The companies, labs and non-profits whose people have sat down with Ved: seaweed and mycelium makers, recyclers, forest protectors and the standards bodies holding everyone to account."
        lowerCurveColor="#d4eedf"
        curveVariant="swell"
      />

      <section className="px-6 md:px-12 py-16 md:py-24 bg-[#d4eedf] relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 text-center md:text-left">
            <span className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.3em] text-[#038f90] justify-center md:justify-start mb-2">
              <Sparkles className="w-3.5 h-3.5" /> {PARTNERS.length} Organisations
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-[#038f90] tracking-tight">Who We Work With</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PARTNERS.map((p, i) => (
              <PartnerCard key={p.slug} partner={p} episode={p.ep ? byEp.get(p.ep) : undefined} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CollaborationCTA topCurveColor="#d4eedf" />
      <Footer />
    </main>
  );
}

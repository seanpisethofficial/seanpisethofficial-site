"use client";

import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { portfolioItems } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Portfolio() {
  return (
    <section id="portfolio" className="section-padding relative">
      <div className="container-premium">
        <SectionHeader
          eyebrow="Portfolio"
          title="A creator portfolio designed like a premium official brand profile."
          description="Placeholder portfolio cards are ready for future videos, projects, gaming work, social campaigns, and creator highlights."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group relative min-h-64 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 shadow-2xl backdrop-blur-2xl transition hover:-translate-y-2 hover:border-cyan-300/35 hover:shadow-glow"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-300/10 via-transparent to-purple-500/14 opacity-60" />
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-3xl transition group-hover:bg-cyan-300/20" />
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                    0{index + 1}
                  </span>
                  <FiArrowUpRight className="text-white/45 transition group-hover:text-cyan-100" size={24} />
                </div>
                <div className="mt-20">
                  <h3 className="font-display text-2xl font-black text-white">{item}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/58">
                    Premium placeholder ready for future creator work, media, and official project details.
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

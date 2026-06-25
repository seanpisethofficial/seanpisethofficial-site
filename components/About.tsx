"use client";

import { motion } from "framer-motion";
import { FiCheckCircle, FiGlobe, FiShield, FiStar } from "react-icons/fi";
import SectionHeader from "./SectionHeader";

const highlights = [
  { label: "Cambodian Creator", icon: FiGlobe },
  { label: "Gaming & Lifestyle", icon: FiStar },
  { label: "Official Social Hub", icon: FiShield },
  { label: "Modern Creator Culture", icon: FiCheckCircle }
];

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-premium">
        <SectionHeader
          eyebrow="About"
          title="A clean official profile for a modern Cambodian creator."
          description="A premium profile hub built to present Sean Piseth Official with a professional identity, trusted social links, and a clean digital brand experience."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.65 }}
            className="glass-card neon-border rounded-[2rem] p-6 sm:p-8 lg:p-10"
          >
            <p className="text-lg leading-9 text-white/74">
              Sean Piseth Official is a Cambodian digital creator and online personality creating
              content across social media platforms. His content focuses on gaming, lifestyle,
              entertainment, creator tools, online growth, and digital culture. The website works as
              his official profile hub, connecting all verified social platforms in one place.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="rounded-3xl border border-white/10 bg-white/[0.045] p-5">
                    <Icon className="mb-4 text-cyan-200" size={24} />
                    <p className="font-display text-lg font-bold text-white">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </motion.article>

          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="glass-card rounded-[2rem] p-6 sm:p-8"
          >
            <p className="text-sm font-bold uppercase tracking-[0.32em] text-neon-cyan/80">Identity</p>
            <div className="mt-6 space-y-5">
              {[
                ["Brand Name", "Sean Piseth Official"],
                ["Website", "seanpisethofficial.com"],
                ["Country", "Cambodia"],
                ["Focus", "Gaming • Lifestyle • Social Media"],
                ["Copyright", "© SeanPisethOfficial 2026"]
              ].map(([label, value]) => (
                <div key={label} className="rounded-3xl border border-white/10 bg-black/18 p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-white/38">{label}</p>
                  <p className="mt-2 font-display text-lg font-bold text-white">{value}</p>
                </div>
              ))}
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

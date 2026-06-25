"use client";

import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";
import { socialLinks } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function SocialLinks() {
  return (
    <section id="socials" className="section-padding relative bg-black/20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/35 to-transparent" />
      <div className="container-premium">
        <SectionHeader
          eyebrow="Socials"
          title="All official social channels in one premium hub."
          description="Connect with Sean Piseth Official across social media, community platforms, creative tools, and professional profiles."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {socialLinks.map((social, index) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: index * 0.035 }}
                className="group glass-card relative overflow-hidden rounded-[1.7rem] p-5 transition duration-300 hover:-translate-y-2 hover:border-cyan-300/35 hover:shadow-glow"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${social.accent} opacity-0 transition duration-300 group-hover:opacity-100`} />
                <div className="relative z-10">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.08] text-white shadow-lg transition group-hover:scale-105 group-hover:text-cyan-100">
                      <Icon size={25} />
                    </div>
                    <FiExternalLink className="text-white/35 transition group-hover:text-cyan-200" />
                  </div>
                  <h3 className="font-display text-xl font-black text-white">{social.name}</h3>
                  <p className="mt-3 min-h-20 text-sm leading-6 text-white/58">{social.description}</p>
                  <span className="mt-5 inline-flex rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-white/70 transition group-hover:border-cyan-300/35 group-hover:text-white">
                    Open Channel
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

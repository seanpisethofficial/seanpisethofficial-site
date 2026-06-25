"use client";

import { motion } from "framer-motion";
import { FiArrowRight, FiRadio, FiUsers } from "react-icons/fi";

export default function Community() {
  return (
    <section id="community" className="section-padding relative overflow-hidden bg-black/25">
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-90px" }}
          transition={{ duration: 0.65 }}
          className="neon-border glass-card relative overflow-hidden rounded-[2.5rem] p-7 sm:p-10 lg:p-14"
        >
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-300/15 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-purple-500/15 blur-3xl" />

          <div className="relative z-10 grid gap-10 lg:grid-cols-[0.72fr_0.28fr] lg:items-center">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.36em] text-neon-cyan/80">
                Community
              </p>
              <h2 className="font-display text-3xl font-black tracking-tight text-white sm:text-5xl">
                Stay connected with new videos, live streams, and creator updates.
              </h2>
              <p className="mt-6 max-w-3xl text-lg leading-9 text-white/68">
                Join Sean Piseth Official across social platforms and stay connected with new
                videos, live streams, updates, and creator content.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#socials"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-black text-black transition hover:-translate-y-1 hover:shadow-glow"
                >
                  Join The Community <FiArrowRight />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-white/12 bg-white/[0.06] px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-white/10"
                >
                  Creator Contact
                </a>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[1.6rem] border border-white/10 bg-white/[0.055] p-6">
                <FiUsers className="mb-5 text-cyan-200" size={30} />
                <p className="font-display text-2xl font-black">Community Hub</p>
                <p className="mt-2 text-sm leading-6 text-white/56">Official channels organized in one place.</p>
              </div>
              <div className="rounded-[1.6rem] border border-white/10 bg-white/[0.055] p-6">
                <FiRadio className="mb-5 text-purple-200" size={30} />
                <p className="font-display text-2xl font-black">Live Updates</p>
                <p className="mt-2 text-sm leading-6 text-white/56">Follow videos, posts, streams, and creator news.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

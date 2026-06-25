"use client";

import { motion } from "framer-motion";
import { contentCards } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function ContentCards() {
  return (
    <section id="content" className="section-padding relative">
      <div className="container-premium">
        <SectionHeader
          eyebrow="Content"
          title="Creator content built for gaming, lifestyle, and digital culture."
          description="A clean overview of the core content pillars connected to the Sean Piseth Official creator brand."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contentCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-70px" }}
                transition={{ duration: 0.5, delay: index * 0.045 }}
                className="group glass-card rounded-[1.7rem] p-6 transition hover:-translate-y-2 hover:border-purple-300/30 hover:shadow-purpleGlow"
              >
                <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl border border-cyan-200/15 bg-cyan-300/10 text-cyan-100 transition group-hover:scale-105">
                  <Icon size={25} />
                </div>
                <h3 className="font-display text-xl font-black text-white">{card.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/58">{card.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

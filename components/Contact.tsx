"use client";

import { motion } from "framer-motion";
import { FiArrowRight, FiMail, FiMessageCircle } from "react-icons/fi";
import { contactItems } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Contact() {
  return (
    <section id="contact" className="section-padding relative bg-black/25">
      <div className="container-premium">
        <SectionHeader
          eyebrow="Contact"
          title="Professional contact points for creator work and community support."
          description="Use the official social links to connect for collaboration, community questions, and creator partnership requests."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {contactItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="glass-card rounded-[1.7rem] p-6 transition hover:-translate-y-2 hover:border-cyan-300/30 hover:shadow-glow"
            >
              <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.07] text-cyan-100">
                {index % 2 === 0 ? <FiMail size={24} /> : <FiMessageCircle size={24} />}
              </div>
              <h3 className="font-display text-xl font-black text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/58">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.55 }}
          className="mt-8 rounded-[2rem] border border-white/10 bg-gradient-to-r from-white/[0.08] via-cyan-300/[0.08] to-purple-500/[0.08] p-6 text-center backdrop-blur-2xl sm:p-8"
        >
          <p className="font-display text-2xl font-black text-white sm:text-3xl">
            Connect with Sean Piseth Official
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/60">
            For the best response, use the official social platform that matches your request: business,
            collaboration, creator partnership, or community support.
          </p>
          <a
            href="#socials"
            className="mt-6 inline-flex items-center justify-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-black text-black transition hover:-translate-y-1 hover:shadow-glow"
          >
            Open Official Socials <FiArrowRight />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

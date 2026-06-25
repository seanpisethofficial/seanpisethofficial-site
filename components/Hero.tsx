"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiArrowRight, FiMail, FiPlayCircle } from "react-icons/fi";
import { socialLinks } from "@/lib/data";

const topSocials = socialLinks.slice(0, 8);

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-hero-radial pt-32 sm:pt-36 lg:pt-40">
      <div className="container-premium relative z-10 grid min-h-[calc(100vh-6rem)] items-center gap-12 pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.065] px-4 py-2 text-sm text-white/70 backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-neon-cyan shadow-[0_0_18px_rgba(68,245,255,.85)]" />
            Official creator profile and social media hub
          </div>

          <h1 className="font-display text-5xl font-black leading-[0.98] tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl xl:text-8xl">
            Sean Piseth <span className="gradient-text">Official</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-cyan-100/90 sm:text-xl">
            Cambodian Digital Creator • Gaming & Lifestyle Creator • Social Media Personality
          </p>

          <p className="mt-5 max-w-2xl text-base leading-8 text-white/62 sm:text-lg">
            Sean Piseth Official is a Cambodian digital creator focused on gaming, lifestyle,
            entertainment, social media growth, and modern creator culture.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#socials"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-black text-black transition hover:-translate-y-1 hover:shadow-glow"
            >
              Follow My Channels
              <FiArrowRight className="transition group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/12 bg-white/[0.065] px-6 py-4 text-sm font-bold text-white backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white/10"
            >
              <FiMail />
              Contact Me
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-6 py-4 text-sm font-bold text-cyan-100 transition hover:-translate-y-1 hover:bg-cyan-300/15"
            >
              <FiPlayCircle />
              View Portfolio
            </a>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            {topSocials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-white/80 shadow-lg backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-300/45 hover:text-white hover:shadow-glow"
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
          className="relative mx-auto w-full max-w-[520px]"
        >
          <div className="absolute -inset-6 animate-pulseGlow rounded-[3rem] bg-gradient-to-r from-cyan-400/20 via-purple-500/20 to-blue-500/20 blur-3xl" />
          <div className="neon-border glass-card relative overflow-hidden rounded-[2rem] p-3 sm:rounded-[2.8rem] sm:p-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.55rem] bg-gradient-to-br from-white/10 via-white/[0.035] to-black sm:rounded-[2.25rem]">
              <Image
                src="/profile.svg"
                alt="Sean Piseth Official black and white cinematic portrait"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 520px"
                className="object-cover grayscale"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 rounded-3xl border border-white/10 bg-black/40 p-4 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.28em] text-cyan-100/70">Official Website</p>
                <p className="mt-1 font-display text-2xl font-black">seanpisethofficial.com</p>
              </div>
            </div>
          </div>

          <div className="absolute -right-2 top-8 hidden rounded-3xl border border-white/10 bg-white/[0.08] px-5 py-4 text-sm text-white/70 shadow-glow backdrop-blur-xl sm:block">
            <span className="block font-display text-2xl font-black text-white">2026</span>
            Creator Profile
          </div>
        </motion.div>
      </div>
    </section>
  );
}

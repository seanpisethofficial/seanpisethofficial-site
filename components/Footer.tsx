import { socialLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-black/40 py-12">
      <div className="container-premium">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.07] font-display text-sm font-black shadow-glow">
                SP
              </span>
              <span>
                <span className="block font-display text-xl font-black text-white">Sean Piseth Official</span>
                <span className="text-sm text-white/50">Official creator profile and social media hub.</span>
              </span>
            </a>
          </div>

          <div className="flex flex-wrap gap-3 lg:justify-end">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-white/64 transition hover:-translate-y-1 hover:border-cyan-300/35 hover:text-white hover:shadow-glow"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-5 border-t border-white/10 pt-8 text-sm text-white/48 md:flex-row md:items-center md:justify-between">
          <p>© SeanPisethOfficial 2026. All Rights Reserved.</p>
          <div className="flex flex-wrap gap-5">
            <a href="/privacy" className="transition hover:text-white">Privacy Policy</a>
            <a href="/terms" className="transition hover:text-white">Terms</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

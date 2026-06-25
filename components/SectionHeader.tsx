import type { ReactNode } from "react";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
};

export default function SectionHeader({ eyebrow, title, description, children }: SectionHeaderProps) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.36em] text-neon-cyan/80">{eyebrow}</p>
      <h2 className="font-display text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-white/66 sm:text-lg">{description}</p>
      {children}
    </div>
  );
}

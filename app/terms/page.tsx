import Link from "next/link";

export const metadata = {
  title: "Terms | Sean Piseth Official",
  description: "Terms for Sean Piseth Official official creator website."
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-night px-5 py-24 text-white">
      <section className="mx-auto max-w-3xl rounded-[2rem] border border-white/10 bg-white/[0.055] p-6 shadow-2xl backdrop-blur-2xl sm:p-10">
        <Link href="/" className="text-sm font-bold text-cyan-200 hover:text-white">← Back Home</Link>
        <h1 className="mt-8 font-display text-4xl font-black">Terms</h1>
        <p className="mt-5 leading-8 text-white/65">
          This website is the official profile and social media hub for Sean Piseth Official. Content
          on this site is provided for informational and branding purposes. Do not copy, misuse, or
          impersonate the Sean Piseth Official brand, name, images, or social identity.
        </p>
        <p className="mt-5 leading-8 text-white/65">
          External links are provided for convenience and may be managed by third-party platforms.
          Sean Piseth Official is not responsible for changes, outages, or policies on external sites.
        </p>
      </section>
    </main>
  );
}

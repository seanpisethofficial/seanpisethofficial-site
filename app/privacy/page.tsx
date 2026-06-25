import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Sean Piseth Official",
  description: "Privacy Policy for Sean Piseth Official official creator website."
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-night px-5 py-24 text-white">
      <section className="mx-auto max-w-3xl rounded-[2rem] border border-white/10 bg-white/[0.055] p-6 shadow-2xl backdrop-blur-2xl sm:p-10">
        <Link href="/" className="text-sm font-bold text-cyan-200 hover:text-white">← Back Home</Link>
        <h1 className="mt-8 font-display text-4xl font-black">Privacy Policy</h1>
        <p className="mt-5 leading-8 text-white/65">
          Sean Piseth Official respects visitor privacy. This website is designed as an official
          creator profile and social media hub. It does not collect personal information by default.
          If contact forms, analytics, or third-party services are added in the future, this policy
          should be updated to explain what data is collected and how it is used.
        </p>
        <p className="mt-5 leading-8 text-white/65">
          External social links may lead to third-party platforms with their own privacy policies.
          Visitors should review those platform policies when using those services.
        </p>
      </section>
    </main>
  );
}

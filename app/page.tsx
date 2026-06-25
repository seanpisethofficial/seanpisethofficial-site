import About from "@/components/About";
import Community from "@/components/Community";
import Contact from "@/components/Contact";
import ContentCards from "@/components/ContentCards";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import SocialLinks from "@/components/SocialLinks";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-night text-white">
      <div className="grid-bg absolute inset-x-0 top-0 h-[720px]" />
      <div className="pointer-events-none absolute left-[-12rem] top-24 h-96 w-96 rounded-full bg-neon-blue/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-[-14rem] top-72 h-[28rem] w-[28rem] rounded-full bg-neon-purple/20 blur-[140px]" />
      <Header />
      <Hero />
      <About />
      <SocialLinks />
      <ContentCards />
      <Community />
      <Portfolio />
      <Contact />
      <Footer />
    </main>
  );
}

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Sections from "@/components/sections/Sections";
import CookieBanner from "@/components/CookieBanner";

export default function Home() {
  return (
    <>
      <div className="site-bg" />

      <div className="site-shell">
        <Header />

        <main>
          <Hero />
          <Sections />
        </main>

        <Footer />
        <CookieBanner />
      </div>
    </>
  );
}
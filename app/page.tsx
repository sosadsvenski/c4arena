import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Zones from "@/components/Zones";
import Pricing from "@/components/Pricing";
import Bar from "@/components/Bar";
import ClubRules from "@/components/ClubRules";
import CtaBand from "@/components/CtaBand";
import LiteMode from "@/components/LiteMode";
import StickyCta from "@/components/StickyCta";
import Contacts from "@/components/Contacts";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Zones />
        <Pricing />
        <CtaBand />
        <Bar />
        <ClubRules />
        <Contacts />
      </main>
      <Footer />
      <LiteMode />
      <StickyCta />
    </>
  );
}

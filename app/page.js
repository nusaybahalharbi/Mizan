import Background from "@/components/Background";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Vision from "@/components/Vision";
import Problem from "@/components/Problem";
import Ecosystem from "@/components/Ecosystem";
import WhyNow from "@/components/WhyNow";
import Market from "@/components/Market";
import BusinessModel from "@/components/BusinessModel";
import Roadmap from "@/components/Roadmap";
import Founder from "@/components/Founder";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Background />
      <Nav />
      <main>
        <Hero />
        <Vision />
        <Problem />
        <Ecosystem />
        <WhyNow />
        <Market />
        <BusinessModel />
        <Roadmap />
        <Founder />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

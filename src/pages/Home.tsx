import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navigation from "../sections/Navigation";
import Hero from "../sections/Hero";
import BadgeBar from "../sections/BadgeBar";
import StaffPillars from "../sections/StaffPillars";
import ImpactTelemetry from "../sections/ImpactTelemetry";
import CareerTimeline from "../sections/CareerTimeline";
import CaseStudies from "../sections/CaseStudies";
import GitHubGalaxy from "../sections/GitHubGalaxy";
import ProductionML from "../sections/ProductionML";
import SkillConstellation from "../sections/SkillConstellation";
import WhyHire from "../sections/WhyHire";
import CredibilityVault from "../sections/CredibilityVault";
import Contact from "../sections/Contact";
import Footer from "../sections/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  const handleNavigate = (target: string) => {
    if (lenisRef.current) {
      const el = document.querySelector(target);
      if (el) {
        lenisRef.current.scrollTo(el as HTMLElement, { offset: -80, duration: 1.2 });
      }
    }
  };

  return (
    <div className="relative">
      <Navigation onNavigate={handleNavigate} />
      <Hero onNavigate={handleNavigate} />
      <BadgeBar />
      <StaffPillars />
      <ImpactTelemetry />
      <CareerTimeline />
      <CaseStudies />
      <GitHubGalaxy />
      <ProductionML />
      <SkillConstellation />
      <WhyHire />
      <CredibilityVault />
      <Contact />
      <Footer />
    </div>
  );
}

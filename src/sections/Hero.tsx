import { useEffect, useRef, useState } from "react";
import DataNetwork from "./DataNetwork";
import { personalInfo } from "../data/resumeFacts";

interface HeroProps {
  onNavigate: (target: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const [loaded, setLoaded] = useState(false);
  const scrollChevronRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (scrollChevronRef.current) {
        scrollChevronRef.current.style.opacity = String(
          Math.max(0, 1 - window.scrollY / 100)
        );
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden"
      style={{ height: "100vh", minHeight: 600 }}
    >
      {/* Data Network Canvas Background */}
      <DataNetwork />

      {/* Content Pill */}
      <div
        className={`frosted-pill absolute z-10 transition-all duration-1000 ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
        style={{
          left: "5vw",
          bottom: "12vh",
          padding: "40px 48px",
          maxWidth: 600,
        }}
      >
        <h1
          className="text-white font-normal tracking-tight"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(36px, 5vw, 56px)",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            textShadow: "0 2px 12px rgba(0,0,0,0.4)",
          }}
        >
          {personalInfo.name}
        </h1>
        <p
          className="mt-3 uppercase tracking-widest"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: 16,
            fontWeight: 300,
            color: "#7DD3FC",
            letterSpacing: "0.06em",
            textShadow: "0 2px 12px rgba(0,0,0,0.4)",
          }}
        >
          {personalInfo.title}
        </p>
        <p
          className="mt-4"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: 15,
            fontWeight: 300,
            color: "rgba(255,255,255,0.8)",
            lineHeight: 1.6,
            maxWidth: 480,
            textShadow: "0 2px 12px rgba(0,0,0,0.4)",
          }}
        >
          {personalInfo.tagline}
        </p>
        <button
          onClick={() => onNavigate("#staff-impact")}
          className="mt-6 inline-block transition-all duration-300 hover:scale-[1.02]"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: 14,
            fontWeight: 400,
            color: "#0F1923",
            background: "#C8973E",
            padding: "12px 28px",
            borderRadius: 4,
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "#D4A84E")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "#C8973E")
          }
        >
          View Staff-Level Impact
        </button>
      </div>

      {/* Scroll indicator chevron */}
      <div
        ref={scrollChevronRef}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
        style={{ color: "rgba(255,255,255,0.4)" }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ animation: "chevronBounce 2s ease-in-out infinite" }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>

      <style>{`
        @keyframes chevronBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(8px); }
        }
      `}</style>
    </section>
  );
}

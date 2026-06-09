import { useEffect, useRef } from "react";
import { personalInfo } from "../data/resumeFacts";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.from(contentRef.current, {
          opacity: 0,
          y: 20,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="w-full bg-[#1C2541] py-[120px] px-6"
    >
      <div ref={contentRef} className="max-w-[600px] mx-auto text-center">
        <h2
          className="text-white"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(28px, 4vw, 44px)",
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
          }}
        >
          Let&apos;s talk about Staff-Level Data Science impact
        </h2>
        <p
          className="mt-6"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: 16,
            fontWeight: 300,
            color: "rgba(255,255,255,0.7)",
            lineHeight: 1.6,
          }}
        >
          If your team needs a Staff Data Scientist who can connect enterprise
          data, production ML, executive decision-making, and modern AI systems.
        </p>

        <a
          href={`mailto:${personalInfo.email}`}
          className="inline-block mt-8 transition-colors duration-300 hover:text-[#C8973E]"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: 18,
            color: "#7DD3FC",
          }}
        >
          {personalInfo.email}
        </a>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <button
            onClick={() => window.open("/Resume for Richard Bigega.pdf", "_blank")}
            className="transition-all duration-300 hover:scale-[1.02]"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: 14,
              fontWeight: 400,
              color: "#0F1923",
              background: "#C8973E",
              padding: "12px 28px",
              borderRadius: 4,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#D4A84E")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#C8973E")}
          >
            Download Resume
          </button>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block transition-all duration-300 hover:border-[#C8973E] hover:text-[#C8973E]"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: 14,
              fontWeight: 400,
              color: "#FFFFFF",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.3)",
              padding: "12px 28px",
              borderRadius: 4,
            }}
          >
            View GitHub
          </a>
        </div>

        <p
          className="mt-10"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: 13,
            fontWeight: 300,
            color: "rgba(255,255,255,0.4)",
          }}
        >
          Austin, TX — Open to senior IC and staff-level data science roles
          nationwide.
        </p>
      </div>
    </section>
  );
}

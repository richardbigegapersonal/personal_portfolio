import { useEffect, useRef } from "react";
import { experience } from "../data/resumeFacts";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CareerTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline bar draws in
      if (lineRef.current) {
        gsap.from(lineRef.current, {
          scaleX: 0,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        });
      }

      // Nodes pop in
      nodeRefs.current.forEach((el, i) => {
        if (el) {
          gsap.from(el, {
            scale: 0,
            opacity: 0,
            duration: 0.5,
            delay: 0.3 + i * 0.3,
            ease: "back.out(2)",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              toggleActions: "play none none none",
            },
          });
        }
      });

      // Detail cards slide up
      cardRefs.current.forEach((el, i) => {
        if (el) {
          gsap.from(el, {
            y: 30,
            opacity: 0,
            duration: 0.6,
            delay: 0.5 + i * 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              toggleActions: "play none none none",
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-[#FDFBF6] py-[120px] px-6">
      <div className="max-w-[1200px] mx-auto">
        <p className="section-label mb-3 text-center">
          Career Timeline as Systems Evolution
        </p>
        <h2
          className="text-[#1C2541] text-center mb-16"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(32px, 4vw, 48px)",
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
          }}
        >
          From embedded systems to autonomous AI
        </h2>

        {/* Horizontal timeline - desktop */}
        <div className="hidden lg:block relative">
          {/* Timeline bar */}
          <div
            ref={lineRef}
            className="absolute top-5 left-[10%] right-[10%] h-0.5 origin-left"
            style={{ background: "rgba(200, 151, 62, 0.4)" }}
          />

          {/* Nodes and cards */}
          <div className="relative flex justify-between px-[10%]">
            {experience.map((exp, i) => (
              <div
                key={exp.company}
                className="flex flex-col items-center"
                style={{ width: "22%" }}
              >
                {/* Node */}
                <div
                  ref={(el) => { nodeRefs.current[i] = el; }}
                  className={`w-5 h-5 rounded-full border-[3px] flex-shrink-0 z-10 ${
                    i === experience.length - 1
                      ? "bg-[#C8973E] border-[#C8973E]"
                      : "bg-[#FDFBF6] border-[#C8973E]"
                  }`}
                />

                {/* Card */}
                <div
                  ref={(el) => { cardRefs.current[i] = el; }}
                  className="mt-8 text-center"
                >
                  <p
                    className="text-[#5B6B8A]"
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 12,
                      letterSpacing: "0.05em",
                    }}
                  >
                    {exp.period}
                  </p>
                  <p
                    className="text-[#1C2541] mt-2"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: 14,
                      fontWeight: 400,
                    }}
                  >
                    {exp.role}
                  </p>
                  <p
                    className="mt-1"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 22,
                      color: "#1C2541",
                    }}
                  >
                    {exp.company}
                  </p>
                  <p
                    className="text-[#C8973E] mt-2"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: 13,
                      fontWeight: 400,
                    }}
                  >
                    {exp.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Vertical timeline - mobile/tablet */}
        <div className="lg:hidden relative pl-8">
          <div
            className="absolute left-2 top-0 bottom-0 w-0.5"
            style={{ background: "rgba(200, 151, 62, 0.4)" }}
          />
          {experience.map((exp, i) => (
            <div key={exp.company} className="relative mb-10 last:mb-0">
              <div
                className={`absolute -left-6 top-1 w-4 h-4 rounded-full border-[3px] ${
                  i === experience.length - 1
                    ? "bg-[#C8973E] border-[#C8973E]"
                    : "bg-[#FDFBF6] border-[#C8973E]"
                }`}
              />
              <p
                className="text-[#5B6B8A]"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 12,
                }}
              >
                {exp.period}
              </p>
              <p
                className="text-[#1C2541] mt-1"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: 14,
                  fontWeight: 400,
                }}
              >
                {exp.role}
              </p>
              <p
                className="mt-1"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 20,
                  color: "#1C2541",
                }}
              >
                {exp.company}
              </p>
              <p
                className="text-[#C8973E] mt-1"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: 13,
                }}
              >
                {exp.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";
import { caseStudies } from "../data/resumeFacts";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CaseStudies() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardRefs.current.forEach((el, i) => {
        if (el) {
          gsap.from(el, {
            y: 40,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          });
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="case-studies"
      ref={sectionRef}
      className="w-full bg-white py-[120px] px-6"
    >
      <div className="max-w-[1200px] mx-auto">
        <p className="section-label mb-3">Signature Case Studies</p>
        <h2
          className="text-[#1C2541] mb-12"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(32px, 4vw, 48px)",
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
          }}
        >
          From business ambiguity to production impact
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {caseStudies.map((cs, i) => (
            <div
              key={cs.id}
              ref={(el) => { cardRefs.current[i] = el; }}
              className="case-card"
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
                <img
                  src={cs.image}
                  alt={cs.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Content */}
              <div className="p-7 lg:p-8">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {cs.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded"
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: 11,
                        fontWeight: 400,
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                        background: "#F3E5C2",
                        color: "#1C2541",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3
                  className="text-[#1C2541] mb-3"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(20px, 2.5vw, 26px)",
                    lineHeight: 1.3,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {cs.title}
                </h3>

                <div className="space-y-3">
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: 14,
                      fontWeight: 300,
                      color: "#5B6B8A",
                      lineHeight: 1.6,
                    }}
                  >
                    <span className="font-medium text-[#1C2541]">Problem:</span>{" "}
                    {cs.problem}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: 14,
                      fontWeight: 300,
                      color: "#5B6B8A",
                      lineHeight: 1.6,
                    }}
                  >
                    <span className="font-medium text-[#1C2541]">Approach:</span>{" "}
                    {cs.approach}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: 14,
                      fontWeight: 300,
                      color: "#5B6B8A",
                      lineHeight: 1.6,
                    }}
                  >
                    <span className="font-medium text-[#1C2541]">Impact:</span>{" "}
                    {cs.impact}
                  </p>
                </div>

                {/* Stack */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {cs.stack.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded"
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: 11,
                        background: "rgba(28,37,65,0.06)",
                        color: "#1C2541",
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* Takeaway */}
                <div
                  className="mt-5 pt-4"
                  style={{ borderTop: "2px solid #C8973E" }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: 13,
                      fontStyle: "italic",
                      color: "#5B6B8A",
                      lineHeight: 1.55,
                    }}
                  >
                    Staff-level takeaway: {cs.takeaway}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";
import { pipelineSteps } from "../data/resumeFacts";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ProductionML() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      stepsRef.current.forEach((el, i) => {
        if (el) {
          gsap.from(el, {
            y: 20,
            opacity: 0,
            duration: 0.6,
            delay: i * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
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
      id="production-ml"
      ref={sectionRef}
      className="w-full bg-[#1C2541] py-[120px] px-6"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-16">
          <p className="section-label mb-3" style={{ color: "rgba(255,255,255,0.5)" }}>
            Production ML Lifecycle
          </p>
          <h2
            className="text-white"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px, 4vw, 48px)",
              lineHeight: 1.2,
            }}
          >
            From ambiguous question to production impact
          </h2>
        </div>

        {/* Pipeline */}
        <div className="flex flex-wrap items-center justify-center gap-3 lg:gap-4">
          {pipelineSteps.map((step, i) => (
            <div key={step.number} className="flex items-center gap-3 lg:gap-4">
              <div
                ref={(el) => { stepsRef.current[i] = el; }}
                className="pipeline-step flex items-center gap-3"
              >
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 20,
                    color: "#C8973E",
                  }}
                >
                  {step.number}
                </span>
                <div>
                  <p
                    className="text-white"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: 13,
                      fontWeight: 400,
                    }}
                  >
                    {step.label}
                  </p>
                  <p
                    className="hidden lg:block"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: 11,
                      color: "rgba(255,255,255,0.5)",
                      fontWeight: 300,
                      maxWidth: 160,
                    }}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
              {i < pipelineSteps.length - 1 && (
                <ArrowRight
                  size={16}
                  className="hidden sm:block flex-shrink-0"
                  style={{ color: "rgba(200, 151, 62, 0.4)" }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Bottom quote */}
        <p
          className="text-center mt-12 mx-auto max-w-[700px]"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(16px, 2vw, 22px)",
            fontStyle: "italic",
            color: "rgba(255,255,255,0.6)",
            lineHeight: 1.5,
          }}
        >
          This is how Staff Data Scientists deliver impact — not just models, but
          complete operating systems.
        </p>
      </div>
    </section>
  );
}

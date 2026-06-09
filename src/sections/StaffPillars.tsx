import { useEffect, useRef } from "react";
import { pillars } from "../data/resumeFacts";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function StaffPillars() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const pillarRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title entrance
      if (titleRef.current) {
        gsap.from(titleRef.current, {
          x: -40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        });
      }

      // Pillars stagger
      pillarRefs.current.forEach((el, i) => {
        if (el) {
          gsap.from(el, {
            x: 40,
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

      // Connector line draw
      if (lineRef.current && sectionRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              end: "bottom 40%",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="staff-impact"
      ref={sectionRef}
      className="w-full bg-[#FDFBF6] py-[120px] px-6"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left column - Title */}
        <div ref={titleRef} className="lg:col-span-4">
          <p className="section-label mb-3">
            What Staff-Level Data Science Means
          </p>
          <h2
            className="text-[#1C2541]"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px, 4vw, 48px)",
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
            }}
          >
            Five pillars that define my work
          </h2>
        </div>

        {/* Right column - Pillars */}
        <div className="lg:col-span-8 relative">
          {/* Vertical connector line */}
          <div
            ref={lineRef}
            className="absolute left-[15px] top-0 bottom-0 w-0.5 origin-top hidden lg:block"
            style={{ background: "rgba(200, 151, 62, 0.3)" }}
          />

          <div className="flex flex-col gap-5">
            {pillars.map((pillar, i) => (
              <div
                key={pillar.number}
                ref={(el) => { pillarRefs.current[i] = el; }}
                className="pillar-card flex gap-5 items-start"
              >
                {/* Number badge */}
                <div
                  className="flex-shrink-0 w-8 h-8 rounded-full bg-[#1C2541] flex items-center justify-center text-[#C8973E]"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 18,
                  }}
                >
                  {pillar.number}
                </div>
                <div>
                  <h3
                    className="text-[#1C2541] mb-2"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(20px, 2.5vw, 28px)",
                      lineHeight: 1.3,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className="text-[#5B6B8A]"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: 15,
                      fontWeight: 300,
                      lineHeight: 1.65,
                    }}
                  >
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

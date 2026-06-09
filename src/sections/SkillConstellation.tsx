import { useEffect, useRef } from "react";
import { skillCategories } from "../data/resumeFacts";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SkillConstellation() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardRefs.current.forEach((el, i) => {
        if (el) {
          gsap.from(el, {
            scale: 0.95,
            opacity: 0,
            duration: 0.7,
            delay: i * 0.08,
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
    <section ref={sectionRef} className="w-full bg-[#FDFBF6] py-[120px] px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-12">
          <p className="section-label mb-3">Technical Skill Constellation</p>
          <h2
            className="text-[#1C2541]"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px, 4vw, 48px)",
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
            }}
          >
            Full-spectrum data science capabilities
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {skillCategories.map((cat, i) => (
            <div
              key={cat.title}
              ref={(el) => { cardRefs.current[i] = el; }}
              className="skill-card"
            >
              <p
                className="mb-4"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: 14,
                  fontWeight: 400,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: "#C8973E",
                }}
              >
                {cat.title}
              </p>
              <ul className="space-y-0">
                {cat.skills.map((skill) => (
                  <li
                    key={skill}
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: 14,
                      fontWeight: 300,
                      color: "#1C2541",
                      lineHeight: 2.0,
                    }}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

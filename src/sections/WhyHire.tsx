import { useEffect, useRef } from "react";
import { whyHire } from "../data/resumeFacts";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function WhyHire() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (titleRef.current) {
        gsap.from(titleRef.current, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        });
      }
      itemRefs.current.forEach((el, i) => {
        if (el) {
          gsap.from(el, {
            x: -20,
            opacity: 0,
            duration: 0.6,
            delay: i * 0.1,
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
    <section
      id="leadership"
      ref={sectionRef}
      className="w-full bg-white py-[120px] px-6"
    >
      <div className="max-w-[800px] mx-auto text-center">
        <h2
          ref={titleRef}
          className="text-[#1C2541]"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(28px, 4vw, 40px)",
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
          }}
        >
          Hire Richard when the role requires more than modeling
        </h2>
        <p
          className="mt-6 mb-10"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: 18,
            fontWeight: 300,
            color: "#5B6B8A",
            lineHeight: 1.6,
          }}
        >
          Bring Richard into the room when the team needs a Staff Data Scientist
          who can:
        </p>

        <ul className="text-left max-w-[640px] mx-auto space-y-4">
          {whyHire.map((item, i) => (
            <li
              key={item}
              ref={(el) => { itemRefs.current[i] = el; }}
              className="flex items-start gap-3"
            >
              <span
                className="flex-shrink-0 mt-2 w-1.5 h-1.5"
                style={{ background: "#C8973E" }}
              />
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: 16,
                  fontWeight: 300,
                  color: "#1C2541",
                  lineHeight: 1.55,
                }}
              >
                {item}
              </span>
            </li>
          ))}
        </ul>

        <div
          className="mt-10 py-6 px-8"
          style={{
            borderTop: "2px solid #C8973E",
            borderBottom: "2px solid #C8973E",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(16px, 2.5vw, 20px)",
              fontStyle: "italic",
              color: "#1C2541",
              lineHeight: 1.5,
            }}
          >
            Richard is the kind of Staff Data Scientist who can own the problem
            from executive ambiguity to production impact.
          </p>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";
import { credibility } from "../data/resumeFacts";
import { Trophy, Shield, BookOpen, Star } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const sections = [
  {
    title: "Awards",
    icon: Trophy,
    items: credibility.awards,
  },
  {
    title: "Certifications",
    icon: Shield,
    items: credibility.certifications,
  },
  {
    title: "Publication",
    icon: BookOpen,
    items: [
      `${credibility.publication.title} — ISBN-13: ${credibility.publication.isbn}`,
    ],
  },
  {
    title: "Patents",
    icon: Star,
    items: credibility.patents,
  },
];

export default function CredibilityVault() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardRefs.current.forEach((el, i) => {
        if (el) {
          gsap.from(el, {
            y: 30,
            opacity: 0,
            duration: 0.8,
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
      id="credibility"
      ref={sectionRef}
      className="w-full bg-[#FDFBF6] py-[120px] px-6"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-12">
          <p className="section-label mb-3">Credibility Vault</p>
          <h2
            className="text-[#1C2541]"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px, 4vw, 48px)",
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
            }}
          >
            Awards, certifications, patents & publications
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {sections.map((sec, i) => {
            const Icon = sec.icon;
            return (
              <div
                key={sec.title}
                ref={(el) => { cardRefs.current[i] = el; }}
                className="cred-card"
              >
                <Icon size={28} color="#C8973E" strokeWidth={1.5} />
                <h3
                  className="mt-4 mb-4 text-[#1C2541]"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 20,
                  }}
                >
                  {sec.title}
                </h3>
                <ul className="space-y-2">
                  {sec.items.map((item) => (
                    <li
                      key={item}
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: 14,
                        fontWeight: 300,
                        color: "#5B6B8A",
                        lineHeight: 1.6,
                      }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

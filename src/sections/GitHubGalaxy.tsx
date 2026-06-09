import { useEffect, useRef } from "react";
import { githubProjects } from "../data/githubProjects";
import { Github, ExternalLink } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const maturityStyles: Record<string, { bg: string; text: string }> = {
  production: { bg: "#1C2541", text: "#FFFFFF" },
  prototype: { bg: "#F3E5C2", text: "#1C2541" },
  research: { bg: "#E8F4FD", text: "#1C2541" },
  "platform component": { bg: "#E8F4FD", text: "#1C2541" },
  learning: { bg: "#F0F0F0", text: "#5B6B8A" },
};

export default function GitHubGalaxy() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (titleRef.current) {
        gsap.from(titleRef.current, {
          opacity: 0,
          duration: 0.6,
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        });
      }
      if (scrollRef.current) {
        gsap.from(scrollRef.current.children, {
          x: 60,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: scrollRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="github-proof"
      ref={sectionRef}
      className="w-full bg-[#FDFBF6] py-[120px]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div ref={titleRef} className="text-center mb-12">
          <p className="section-label mb-3">GitHub Proof-of-Work</p>
          <h2
            className="text-[#1C2541]"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px, 4vw, 48px)",
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
            }}
          >
            Production code, not just notebooks
          </h2>
        </div>
      </div>

      {/* Horizontal scrollable cards */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto hide-scrollbar px-6 lg:px-12 pb-4"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {githubProjects.map((project) => {
          const matStyle = maturityStyles[project.maturity] || maturityStyles.prototype;
          return (
            <a
              key={project.repo}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card group"
              style={{ scrollSnapAlign: "start" }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3
                  className="text-[#1C2541] group-hover:text-[#C8973E] transition-colors"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 22,
                  }}
                >
                  {project.name}
                </h3>
                <ExternalLink
                  size={16}
                  className="text-[#5B6B8A] group-hover:text-[#C8973E] transition-colors flex-shrink-0"
                />
              </div>

              <span
                className="inline-block px-2.5 py-1 rounded mb-3"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: 11,
                  fontWeight: 400,
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  background: matStyle.bg,
                  color: matStyle.text,
                }}
              >
                {project.maturity}
              </span>

              <p
                className="text-[#5B6B8A]"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: 14,
                  fontWeight: 300,
                  lineHeight: 1.55,
                }}
              >
                {project.capability}
              </p>

              <p
                className="mt-2"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: 13,
                  fontWeight: 300,
                  color: "rgba(28,37,65,0.6)",
                  lineHeight: 1.5,
                }}
              >
                {project.signal}
              </p>

              <div className="flex flex-wrap gap-1 mt-3">
                {project.stack.map((s) => (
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

              <div
                className="mt-auto pt-3"
                style={{ borderTop: "1px solid rgba(28,37,65,0.08)" }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: 13,
                    fontStyle: "italic",
                    color: "#5B6B8A",
                    lineHeight: 1.5,
                  }}
                >
                  {project.staffRelevance}
                </p>
              </div>
            </a>
          );
        })}

        {/* View All card */}
        <a
          href="https://github.com/richardbigegapersonal"
          target="_blank"
          rel="noopener noreferrer"
          className="project-card flex flex-col items-center justify-center text-center"
          style={{
            background: "#1C2541",
            scrollSnapAlign: "start",
            minHeight: 420,
          }}
        >
          <Github size={40} color="#C8973E" />
          <p
            className="mt-6 text-white"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: 16,
              fontWeight: 400,
            }}
          >
            View all 17 repositories on GitHub
          </p>
        </a>
      </div>
    </section>
  );
}

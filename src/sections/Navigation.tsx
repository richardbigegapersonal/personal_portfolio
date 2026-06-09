import { useEffect, useRef, useState } from "react";

interface NavigationProps {
  onNavigate: (target: string) => void;
}

const navLinks = [
  { label: "Staff Impact", target: "#staff-impact" },
  { label: "Case Studies", target: "#case-studies" },
  { label: "Production ML", target: "#production-ml" },
  { label: "GitHub Proof", target: "#github-proof" },
  { label: "Leadership", target: "#leadership" },
  { label: "Credibility", target: "#credibility" },
  { label: "Contact", target: "#contact" },
];

export default function Navigation({ onNavigate }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks.map((l) => l.target.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px -60% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleClick = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-[rgba(253,251,246,0.92)] shadow-sm"
          : "bg-transparent"
      }`}
      style={{ height: 64 }}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-full flex items-center justify-between">
        <button
          onClick={() => handleClick("#hero")}
          className={`font-mono text-sm font-medium tracking-wider transition-colors ${
            scrolled ? "text-[#1C2541]" : "text-white"
          }`}
        >
          RB
        </button>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.target}
              onClick={() => handleClick(link.target)}
              className={`nav-link transition-colors ${
                scrolled ? "text-[#1C2541]" : "text-white/80"
              } hover:text-[#C8973E] ${
                activeSection === link.target.slice(1) ? "text-[#C8973E]" : ""
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-0.5 transition-all ${
              scrolled ? "bg-[#1C2541]" : "bg-white"
            } ${mobileOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-5 h-0.5 transition-all ${
              scrolled ? "bg-[#1C2541]" : "bg-white"
            } ${mobileOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-5 h-0.5 transition-all ${
              scrolled ? "bg-[#1C2541]" : "bg-white"
            } ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 backdrop-blur-xl bg-[rgba(253,251,246,0.96)] shadow-md transition-all duration-300 overflow-hidden ${
          mobileOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <button
              key={link.target}
              onClick={() => handleClick(link.target)}
              className={`nav-link text-left py-2 text-[#1C2541] hover:text-[#C8973E] ${
                activeSection === link.target.slice(1) ? "text-[#C8973E]" : ""
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

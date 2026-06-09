import { useEffect, useRef } from "react";
import { metrics } from "../data/resumeFacts";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function MetricCard({
  metric,
  index,
}: {
  metric: (typeof metrics)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cardRef.current) {
        gsap.from(cardRef.current, {
          scale: 0.95,
          opacity: 0,
          duration: 0.7,
          delay: index * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        });
      }

      if (numRef.current) {
        const proxy = { val: 0 };
        gsap.to(proxy, {
          val: metric.value,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: numRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          onUpdate: () => {
            if (numRef.current) {
              const v = Math.round(proxy.val);
              numRef.current.textContent = `${metric.prefix}${v}${metric.suffix}`;
            }
          },
        });
      }
    });
    return () => ctx.revert();
  }, [metric, index]);

  return (
    <div
      ref={cardRef}
      className="glass-card p-8 flex flex-col justify-between"
      style={{ minHeight: 160 }}
    >
      <span
        ref={numRef}
        className="block"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(36px, 4vw, 48px)",
          color: "#C8973E",
          lineHeight: 1.1,
        }}
      >
        {metric.prefix}0{metric.suffix}
      </span>
      <p
        className="mt-4"
        style={{
          fontFamily: "var(--font-body)",
          fontSize: 14,
          fontWeight: 300,
          color: "rgba(255,255,255,0.7)",
          lineHeight: 1.55,
        }}
      >
        {metric.label}
      </p>
    </div>
  );
}

export default function ImpactTelemetry() {
  return (
    <section className="w-full bg-[#1C2541] py-[120px] px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Title cell - spans 2 columns on large */}
          <div className="sm:col-span-2 lg:col-span-2 flex flex-col justify-center mb-4 lg:mb-0">
            <h2
              className="text-white"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(32px, 4vw, 40px)",
                lineHeight: 1.2,
              }}
            >
              Impact Telemetry
            </h2>
            <p
              className="mt-4"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: 15,
                fontWeight: 300,
                color: "rgba(255,255,255,0.6)",
                lineHeight: 1.6,
              }}
            >
              Measurable business outcomes across retention, customer
              experience, forecasting, and AI platform scale.
            </p>
          </div>

          {metrics.map((metric, i) => (
            <MetricCard key={metric.label} metric={metric} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

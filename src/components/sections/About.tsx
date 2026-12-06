import { useRef } from "react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { VisionPortrait } from "@/components/shared/VisionPortrait";
import { useCountUp } from "@/hooks/useCountUp";
import { PERSONAL } from "@/constants";
import { STATS } from "@/data/stats";
import { EDUCATION } from "@/data/education";
import { gsap, useGSAP, MOTION_MEDIA } from "@/utils/gsap";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_MEDIA.motion, () => {
        // Curtain wipe reveal on portrait card
        gsap.fromTo(
          ".about-portrait-card",
          { clipPath: "inset(14% 0% 14% 0%)", y: 40, opacity: 0 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            y: 0,
            opacity: 1,
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".about-portrait-card",
              start: "top 85%",
              once: true,
            },
          }
        );

        gsap.from(".about-portrait-img", {
          scale: 1.05,
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-portrait-card",
            start: "top 85%",
            once: true,
          },
        });

        // Scroll-scrubbed word-by-word reading illumination on bio
        gsap.fromTo(
          ".about-bio-word",
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.04,
            ease: "none",
            scrollTrigger: {
              trigger: ".about-bio",
              start: "top 84%",
              end: "bottom 52%",
              scrub: 0.45,
            },
          }
        );

        gsap.from(".about-stat-card", {
          y: 30,
          opacity: 0,
          scale: 0.96,
          duration: 0.75,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-stats-grid",
            start: "top 85%",
            once: true,
          },
        });

        gsap.from(".about-edu-header", {
          y: 18,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-edu-header",
            start: "top 88%",
            once: true,
          },
        });

        gsap.from(".about-edu-item", {
          y: 32,
          opacity: 0,
          duration: 0.8,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-edu-list",
            start: "top 84%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  const bioWords = PERSONAL.bio.split(" ");

  return (
    <section ref={sectionRef} id="about" className="relative border-b border-border py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Profile" title="The Engineer Behind the Work" />

        <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div className="about-portrait-card relative mx-auto w-full max-w-sm lg:mx-0">
            <VisionPortrait />
          </div>

          <div>
            <p className="about-bio text-justify text-base leading-relaxed text-ivory sm:text-lg">
              {bioWords.map((word, idx) => (
                <span key={`${word}-${idx}`} className="about-bio-word inline">
                  {word}
                  {idx < bioWords.length - 1 ? " " : ""}
                </span>
              ))}
            </p>

            {/* Architectural 1px hairline stats bar */}
            <div className="about-stats-grid mt-12 grid grid-cols-2 divide-x divide-y divide-border border border-border bg-void/65 backdrop-blur-sm sm:grid-cols-4 sm:divide-y-0">
              {STATS.map((stat) => (
                <StatCard key={stat.label} {...stat} />
              ))}
            </div>

            {/* Education Ledger */}
            <div className="mt-16 border-t border-border pt-12">
              <div className="about-edu-header mb-8 flex items-center justify-between">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-fog">
                  Academic Background
                </p>
                <span className="font-mono text-xs text-fog">UiTM</span>
              </div>
              <EducationTimeline />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  label,
  value,
  suffix,
  decimals,
}: (typeof STATS)[number]) {
  const { ref, value: animated } = useCountUp({ end: value, decimals });

  return (
    <div ref={ref} className="about-stat-card bg-surface/50 px-5 py-6">
      <p className="font-display text-3xl font-bold tabular-nums tracking-tight text-ivory sm:text-4xl">
        {decimals ? animated.toFixed(decimals) : Math.round(animated)}
        <span className="text-mist">{suffix}</span>
      </p>
      <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-fog">
        {label}
      </p>
    </div>
  );
}

function EducationTimeline() {
  return (
    <ol className="about-edu-list divide-y divide-border border-y border-border">
      {EDUCATION.map((edu, i) => (
        <li
          key={edu.degree}
          className="about-edu-item grid grid-cols-1 gap-4 py-7 sm:grid-cols-[0.34fr_0.66fr] sm:gap-8"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ivory">
              0{i + 1} · {edu.period}
            </p>
            <p className="mt-1.5 font-mono text-xs text-fog">{edu.location}</p>
            <span className="mt-3 inline-flex items-center rounded-sm border border-border-strong bg-tint px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ivory">
              {edu.gpa}
            </span>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold uppercase tracking-tight text-ivory sm:text-xl">
              {edu.degree}
            </h3>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-mist">
              {edu.institution}
            </p>
            <p className="mt-3 text-justify text-sm leading-relaxed text-mist">{edu.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

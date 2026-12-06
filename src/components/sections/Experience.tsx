import { useRef } from "react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { EXPERIENCE } from "@/data/experience";
import { gsap, useGSAP, MOTION_MEDIA } from "@/utils/gsap";

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_MEDIA.motion, () => {
        gsap.fromTo(
          ".exp-progress-rail",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".exp-list",
              start: "top 75%",
              end: "bottom 65%",
              scrub: 0.4,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative border-b border-border py-28 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Career"
          title="Industry Experience"
          description="Hands-on engineering roles delivering safety-critical industrial workflows and university-wide management platforms."
        />

        <div className="exp-list relative mt-16 divide-y divide-border border-y border-border pl-6 sm:pl-8">
          {/* Scroll-scrubbed vertical progress rail */}
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-0 left-0 top-0 w-px bg-border"
          >
            <div className="exp-progress-rail h-full w-full origin-top bg-ivory will-change-transform" />
          </div>

          {EXPERIENCE.map((exp, i) => (
            <ExperienceRow key={exp.company} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceRow({ exp, index }: { exp: (typeof EXPERIENCE)[number]; index: number }) {
  const rowRef = useRef<HTMLElement>(null);
  const num = String(index + 1).padStart(2, "0");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_MEDIA.motion, () => {
        const tl = gsap.timeline({
          defaults: { duration: 0.7, ease: "power3.out" },
          scrollTrigger: {
            trigger: rowRef.current,
            start: "top 82%",
            once: true,
          },
        });

        tl.from(".exp-meta", { x: -20, opacity: 0 })
          .from(".exp-heading", { y: 20, opacity: 0 }, "-=0.55")
          .from(".exp-summary", { y: 18, opacity: 0 }, "-=0.5")
          .from(
            ".exp-highlight",
            { y: 14, opacity: 0, duration: 0.55, stagger: 0.055 },
            "-=0.45"
          )
          .from(
            ".exp-tag",
            { y: 10, opacity: 0, duration: 0.45, stagger: 0.03 },
            "-=0.35"
          );
      });
    },
    { scope: rowRef }
  );

  return (
    <article
      ref={rowRef}
      className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-[0.36fr_0.64fr] lg:gap-14 sm:py-16"
    >
      {/* Left Column: Index, Period, Company & Location */}
      <div className="exp-meta flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-fog">
            <span className="text-ivory">Role {num}</span>
            <span>·</span>
            <span>{exp.period}</span>
          </div>
          <p className="mt-3 font-display text-lg font-bold uppercase tracking-tight text-ivory">
            {exp.company}
          </p>
          <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-fog">
            {exp.location}
          </p>
        </div>
      </div>

      {/* Right Column: Role Title, Summary, Bullet Points & Tech Tags */}
      <div>
        <h3 className="exp-heading font-display text-2xl font-bold uppercase tracking-tight text-ivory sm:text-3xl">
          {exp.role}
        </h3>

        <p className="exp-summary mt-4 text-justify text-base leading-relaxed text-mist">
          {exp.summary}
        </p>

        <ul className="mt-6 space-y-3 border-t border-border pt-6">
          {exp.highlights.map((h) => (
            <li
              key={h}
              className="exp-highlight flex items-start gap-3 text-justify text-sm leading-relaxed text-mist"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-ivory" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-1.5">
          {exp.tags.map((tag) => (
            <span
              key={tag}
              className="exp-tag rounded-sm border border-border bg-tint px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-mist"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

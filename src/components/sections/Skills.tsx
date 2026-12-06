import { useRef } from "react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SKILLS } from "@/data/skills";
import type { SkillCategory } from "@/types";
import { gsap, ScrollTrigger, useGSAP, MOTION_MEDIA } from "@/utils/gsap";

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  Frontend:
    "Responsive interfaces, modern component architectures, and accessible motion systems.",
  Backend:
    "RESTful APIs, relational data modeling, authentication, and server-side business logic.",
  Programming:
    "Core object-oriented and procedural foundations across web, desktop, and engine scripting.",
  "Game Development":
    "Interactive 3D environments, XR/VR spatial interactions, physics, and custom assets.",
  "UI/UX & Analysis":
    "Requirement gathering, workflow modeling, wireframing, and human-centered interface design.",
  "CMS & SEO":
    "Production WordPress deployments, hosting infrastructure, and technical search optimization.",
  "Tools & Platforms":
    "Version control, development environments, systems diagrams, and multimedia post-production.",
};

const MARQUEE_STACK = [
  "REACT",
  "TYPESCRIPT",
  "NEXT.JS",
  "GSAP",
  "THREE.JS",
  "LARAVEL",
  "UNITY 3D",
  "TAILWIND CSS",
  "NODE.JS",
  "MYSQL",
  "FLUTTER",
  "FIGMA",
];

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_MEDIA.motion, () => {
        // Infinite kinetic marquee that responds smoothly to scroll velocity
        const marqueeTween = gsap.to(".skills-marquee-track", {
          xPercent: -50,
          duration: 26,
          ease: "none",
          repeat: -1,
        });

        let resetTimer: gsap.core.Tween | null = null;
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const boost = gsap.utils.clamp(1, 3.2, 1 + Math.abs(self.getVelocity()) / 700);
            const dir = self.direction === -1 ? -1 : 1;
            gsap.to(marqueeTween, {
              timeScale: boost * dir,
              duration: 0.2,
              overwrite: true,
            });
            resetTimer?.kill();
            resetTimer = gsap.to(marqueeTween, {
              timeScale: dir,
              duration: 0.65,
              delay: 0.15,
              ease: "power2.out",
            });
          },
        });

        // 3D perspective lift batch wave for hairline matrix cells
        const cells = gsap.utils.toArray<HTMLElement>(".skill-cell");
        gsap.set(cells, {
          opacity: 0,
          y: 40,
          rotateX: 9,
          scale: 0.96,
          transformPerspective: 900,
          transformOrigin: "50% 0%",
        });

        ScrollTrigger.batch(cells, {
          start: "top 86%",
          once: true,
          interval: 0.1,
          batchMax: 3,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              rotateX: 0,
              scale: 1,
              duration: 0.85,
              stagger: 0.09,
              ease: "power3.out",
              overwrite: true,
            });
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="skills" className="relative border-b border-border py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="What I Do"
          title="Capabilities & Toolkit"
          description="Full-stack web development, enterprise business systems, and interactive 3D engineering — structured for reliability and speed."
        />

        {/* Scroll-velocity-reactive kinetic tech marquee */}
        <div
          aria-hidden
          className="mt-14 overflow-hidden border-y border-border bg-void/50 py-3.5"
        >
          <div className="skills-marquee-track flex w-max items-center will-change-transform">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center">
                {MARQUEE_STACK.map((item) => (
                  <span
                    key={`${dup}-${item}`}
                    className="inline-flex items-center font-mono text-xs uppercase tracking-[0.26em] text-mist"
                  >
                    <span className="px-5">{item}</span>
                    <span className="h-1 w-1 rounded-full bg-ivory/40" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Architectural 1px Hairline Matrix inspired by reference */}
        <div className="mt-12 grid grid-cols-1 border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((category, i) => (
            <SkillCategoryCell key={category.title} category={category} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCategoryCell({
  category,
  index,
}: {
  category: SkillCategory;
  index: number;
}) {
  const Icon = category.icon;
  const num = String(index + 1).padStart(2, "0");
  const description =
    CATEGORY_DESCRIPTIONS[category.title] ??
    "Production tools and technologies used across client and engineering projects.";

  return (
    <div className="skill-cell group flex flex-col justify-between border-b border-r border-border bg-void/65 p-7 backdrop-blur-sm transition-colors duration-300 hover:bg-void/80 sm:p-9">
      <div>
        <div className="flex items-center justify-between font-mono text-xs text-fog">
          <span>{num}</span>
          <Icon className="h-4 w-4 text-mist transition-colors group-hover:text-ivory" />
        </div>

        <h3 className="mt-5 font-display text-xl font-bold uppercase tracking-tight text-ivory">
          {category.title}
        </h3>

        <p className="mt-2.5 text-justify text-sm leading-relaxed text-mist">
          {description}
        </p>
      </div>

      <div className="mt-7 flex flex-wrap gap-1.5 border-t border-border pt-5">
        {category.skills.map((skill) => (
          <span
            key={skill.name}
            className="rounded-sm border border-border bg-tint px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-ivory/90"
          >
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
}

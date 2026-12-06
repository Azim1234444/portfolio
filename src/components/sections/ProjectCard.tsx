import { useRef } from "react";
import { Link } from "react-router-dom";
import { FiGithub, FiArrowUpRight } from "react-icons/fi";
import { ArrowRight } from "lucide-react";
import type { ProjectItem } from "@/types";
import { gsap, useGSAP, MOTION_MEDIA } from "@/utils/gsap";

export function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const cardRef = useRef<HTMLElement>(null);
  const caseNumber = String(index + 1).padStart(2, "0");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_MEDIA.motion, () => {
        const tl = gsap.timeline({
          defaults: { duration: 0.78, ease: "power3.out" },
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 82%",
            once: true,
          },
        });

        tl.fromTo(
          ".proj-frame",
          { clipPath: "inset(14% 0% 14% 0%)", y: 42, opacity: 0 },
          { clipPath: "inset(0% 0% 0% 0%)", y: 0, opacity: 1, duration: 0.95 }
        )
          .from(".proj-media", { scale: 1.16, duration: 1.15 }, "<")
          .from(".proj-meta", { x: -16, opacity: 0, duration: 0.6 }, "-=0.68")
          .from(".proj-title", { y: 26, opacity: 0, duration: 0.75 }, "-=0.52")
          .from(".proj-desc", { y: 20, opacity: 0, duration: 0.65 }, "-=0.52")
          .from(
            ".proj-tag",
            { y: 12, opacity: 0, scale: 0.94, duration: 0.45, stagger: 0.035 },
            "-=0.45"
          )
          .from(".proj-actions", { y: 16, opacity: 0, duration: 0.55 }, "-=0.35");

        // Stronger screenshot parallax inside browser frame
        gsap.fromTo(
          ".proj-parallax",
          { yPercent: -9 },
          {
            yPercent: 9,
            ease: "none",
            scrollTrigger: {
              trigger: cardRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );

        // Dual-speed editorial depth: text column glides gently counter to image on desktop
        mm.add("(min-width: 1024px)", () => {
          gsap.fromTo(
            ".proj-info-col",
            { y: 26 },
            {
              y: -26,
              ease: "none",
              scrollTrigger: {
                trigger: cardRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        });
      });
    },
    { scope: cardRef }
  );

  return (
    <article ref={cardRef} className="group relative overflow-hidden py-16 sm:py-24">
      <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.18fr_0.82fr] lg:gap-14">
        {/* Left Column: Browser-Framed Project Screenshot */}
        <Link
          to={`/projects/${project.slug}`}
          aria-label={`View ${project.title} case study`}
          className="proj-frame block overflow-hidden rounded-sm border border-border bg-void/65 backdrop-blur-sm transition-colors duration-300 group-hover:border-border-strong"
        >
          {/* Minimalist browser chrome bar */}
          <div className="flex items-center justify-between border-b border-border bg-void/75 px-3.5 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-ivory/25" />
              <span className="h-2 w-2 rounded-full bg-ivory/25" />
              <span className="h-2 w-2 rounded-full bg-ivory/25" />
            </div>
            <span className="truncate font-mono text-[10px] uppercase tracking-[0.18em] text-fog">
              {project.demo ? project.demo.replace(/^https?:\/\//, "").replace(/\/$/, "") : project.slug}
            </span>
            <span className="font-mono text-[10px] text-fog">{project.year}</span>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
            <div className="proj-parallax h-[120%] w-full -translate-y-[10%] will-change-transform">
              {project.image ? (
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  loading="lazy"
                  className="proj-media h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div
                  aria-hidden
                  className="proj-media h-full w-full"
                  style={{
                    background: `linear-gradient(135deg, ${project.gradient[0]}, ${project.gradient[1]})`,
                  }}
                />
              )}
            </div>
          </div>
        </Link>

        {/* Right Column: Case Number, Uppercase Title, Description, Tags & Actions */}
        <div className="proj-info-col flex flex-col items-start will-change-transform">
          <div className="proj-meta flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-fog">
            <span className="text-ivory">Case {caseNumber}</span>
            <span>·</span>
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>

          <h3 className="proj-title mt-4 text-balance font-display text-2xl font-bold uppercase leading-[1.04] tracking-tight text-ivory sm:text-3xl lg:text-4xl">
            <Link
              to={`/projects/${project.slug}`}
              className="transition-colors duration-200 hover:text-mist"
            >
              {project.title}
            </Link>
          </h3>

          <p className="proj-desc mt-4 text-justify text-sm leading-relaxed text-mist sm:text-base">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.tags.slice(0, 6).map((tag) => (
              <span
                key={tag}
                className="proj-tag rounded-sm border border-border bg-tint px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-mist"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 6 && (
              <span className="proj-tag rounded-sm border border-border bg-tint px-2.5 py-1 font-mono text-[10.5px] text-fog">
                +{project.tags.length - 6}
              </span>
            )}
          </div>

          <div className="proj-actions mt-8 flex w-full flex-wrap items-center gap-6 border-t border-border pt-5">
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex min-h-10 items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:text-mist"
            >
              View Project
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} live site`}
                className="inline-flex min-h-10 items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-mist transition-colors hover:text-ivory"
              >
                Live Site <FiArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} source code on GitHub`}
                className="inline-flex min-h-10 items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-mist transition-colors hover:text-ivory"
              >
                <FiGithub className="h-3.5 w-3.5" /> Code
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

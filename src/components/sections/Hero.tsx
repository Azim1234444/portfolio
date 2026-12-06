import { useRef } from "react";
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { Download, FolderKanban, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/shared/Magnetic";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useSmoothScroll } from "@/context/SmoothScrollProvider";
import { PERSONAL, SOCIAL_LINKS } from "@/constants";
import { gsap, useGSAP, MOTION_MEDIA } from "@/utils/gsap";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const role = useTypewriter({ words: PERSONAL.roles, startDelay: 350 });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_MEDIA.motion, () => {
        const tl = gsap.timeline({
          defaults: { duration: 0.85, ease: "power3.out" },
          delay: 0.06,
        });

        tl.from(".hero-status", { y: 20, opacity: 0, duration: 0.65 })
          .from(
            ".hero-title-word",
            {
              yPercent: 120,
              rotateX: -32,
              opacity: 0,
              transformPerspective: 900,
              transformOrigin: "50% 100%",
              duration: 1,
              ease: "power4.out",
              stagger: 0.075,
            },
            "-=0.38"
          )
          .from(".hero-role", { y: 18, opacity: 0, duration: 0.65 }, "-=0.55")
          .from(".hero-pitch", { y: 20, opacity: 0, duration: 0.7 }, "-=0.48")
          .from(
            ".hero-cta",
            { y: 22, opacity: 0, scale: 0.96, duration: 0.65, stagger: 0.08 },
            "-=0.45"
          )
          .from(
            ".hero-social-line",
            { scaleX: 0, opacity: 0, duration: 0.6, stagger: 0.05 },
            "-=0.4"
          )
          .from(
            ".hero-social-item",
            { y: 14, opacity: 0, scale: 0.88, duration: 0.5, stagger: 0.06 },
            "-=0.4"
          )
          .from(".hero-scroll-cue", { opacity: 0, y: 10, duration: 0.6 }, "-=0.25");

        gsap.to(".hero-scroll-arrow", {
          y: 6,
          duration: 1.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // Kinetic split-scroll exit: top name glides left, bottom name glides right
        const exitTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });

        exitTl
          .to(".hero-line-top", { x: -72, ease: "none" }, 0)
          .to(".hero-line-bottom", { x: 72, ease: "none" }, 0)
          .to(".hero-parallax", { y: -70, scale: 0.95, opacity: 0.15, ease: "none" }, 0);

        gsap.to(".hero-scroll-cue", {
          opacity: 0,
          y: 16,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "20% top",
            scrub: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden border-b border-border pb-20 pt-28 sm:pt-32"
    >
      <div className="hero-parallax relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 text-center will-change-transform sm:px-8">
        <div className="flex flex-col items-center">
          {/* Availability status line */}
          <div className="hero-status mb-6 inline-flex items-center gap-2.5 rounded-sm border border-border bg-void/80 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-mist">
              Open to opportunities · Malaysia
            </span>
          </div>

          {/* Giant Centered Uppercase Display Headline */}
          <h1 className="font-display text-[clamp(2.75rem,8vw,6.5rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-ivory">
            <span className="hero-line-top block overflow-hidden pb-[0.06em] will-change-transform">
              {["MUHAMMAD", "NUR", "AZIM"].map((word, idx) => (
                <span key={word} className="inline-block">
                  <span className="hero-title-word inline-block will-change-transform">
                    {word}
                  </span>
                  {idx < 2 ? "\u00A0" : ""}
                </span>
              ))}
            </span>
            <span className="hero-line-bottom mt-1 block overflow-hidden pb-[0.06em] text-ivory/90 will-change-transform">
              {["ABDUL", "HALIM"].map((word, idx) => (
                <span key={word} className="inline-block">
                  <span className="hero-title-word inline-block will-change-transform">
                    {word}
                  </span>
                  {idx < 1 ? "\u00A0" : ""}
                </span>
              ))}
            </span>
          </h1>

          {/* Spaced uppercase role / typewriter bar */}
          <div className="hero-role mt-6 flex h-8 items-center justify-center font-mono text-xs uppercase tracking-[0.28em] text-mist sm:text-sm">
            <span className="mr-2 text-fog">//</span>
            <span>{role}</span>
            <span className="ml-1.5 h-4 w-[2px] animate-pulse bg-ivory" />
          </div>

          {/* Concise centered pitch */}
          <p className="hero-pitch mt-5 max-w-2xl text-balance text-base leading-relaxed text-mist sm:text-lg">
            {PERSONAL.tagline}
          </p>

          {/* Sharp High-Contrast CTA Pair + Secondary Action */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <div className="hero-cta">
              <Magnetic strength={0.25}>
                <Button size="lg" variant="primary" onClick={() => scrollTo("#projects")}>
                  <FolderKanban /> View Selected Work
                </Button>
              </Magnetic>
            </div>

            <div className="hero-cta">
              <Magnetic strength={0.25}>
                <Button size="lg" variant="outline" onClick={() => scrollTo("#contact")}>
                  <Send /> Start a Conversation
                </Button>
              </Magnetic>
            </div>

            <div className="hero-cta">
              <Magnetic strength={0.25}>
                <Button asChild size="lg" variant="ghost">
                  <a href={PERSONAL.resumeUrl} download>
                    <Download /> Resume PDF
                  </a>
                </Button>
              </Magnetic>
            </div>
          </div>

          {/* Minimalist social links row */}
          <div className="mt-12 flex items-center gap-4">
            <span className="hero-social-line h-px w-8 origin-right bg-border-strong" />
            <div className="flex items-center gap-1.5">
              <div className="hero-social-item">
                <SocialIcon href={SOCIAL_LINKS.github} label="GitHub" icon={FiGithub} />
              </div>
              <div className="hero-social-item">
                <SocialIcon href={SOCIAL_LINKS.linkedin} label="LinkedIn" icon={FiLinkedin} />
              </div>
              <div className="hero-social-item">
                <SocialIcon href={SOCIAL_LINKS.email} label="Email" icon={FiMail} />
              </div>
            </div>
            <span className="hero-social-line h-px w-8 origin-left bg-border-strong" />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollTo("#about")}
        className="hero-scroll-cue absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-fog transition-colors hover:text-ivory sm:flex"
        aria-label="Scroll to About section"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="hero-scroll-arrow inline-flex">
          <FiArrowDown className="h-3.5 w-3.5" />
        </span>
      </button>
    </section>
  );
}

function SocialIcon({
  href,
  label,
  icon: Icon,
}: {
  href: string;
  label: string;
  icon: typeof FiGithub;
}) {
  return (
    <Magnetic strength={0.35}>
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        aria-label={label}
        className="flex h-10 w-10 items-center justify-center rounded-sm border border-border bg-void/70 text-mist transition-colors hover:border-ivory hover:text-ivory"
      >
        <Icon className="h-4 w-4" />
      </a>
    </Magnetic>
  );
}

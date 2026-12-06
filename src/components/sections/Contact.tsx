import { useRef } from "react";
import { motion } from "framer-motion";
import { Loader2, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { FiGithub, FiLinkedin, FiMail, FiArrowUpRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Magnetic } from "@/components/shared/Magnetic";
import { useContactForm, HONEYPOT_FIELD } from "@/hooks/useContactForm";
import { PERSONAL, SOCIAL_LINKS } from "@/constants";
import { gsap, useGSAP, MOTION_MEDIA } from "@/utils/gsap";

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const { formRef, status, message, handleSubmit } = useContactForm();
  const waHref = SOCIAL_LINKS.whatsapp
    ? `https://wa.me/${SOCIAL_LINKS.whatsapp.replace(/[^\d]/g, "")}`
    : undefined;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_MEDIA.motion, () => {
        const bannerTl = gsap.timeline({
          defaults: { duration: 0.8, ease: "power3.out" },
          scrollTrigger: {
            trigger: ".contact-banner",
            start: "top 84%",
            once: true,
          },
        });

        bannerTl
          .from(".contact-eyebrow", { y: 16, opacity: 0, duration: 0.6 })
          .from(
            ".contact-title-line",
            { yPercent: 112, opacity: 0, duration: 0.9, ease: "power4.out", stagger: 0.1 },
            "-=0.4"
          )
          .from(".contact-sub", { y: 18, opacity: 0, duration: 0.65 }, "-=0.5")
          .from(
            ".contact-banner-cta",
            { y: 16, opacity: 0, duration: 0.6, stagger: 0.08 },
            "-=0.45"
          );

        // Opposing horizontal lock-in on the giant closing banner lines
        const lockTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".contact-banner",
            start: "top 95%",
            end: "top 42%",
            scrub: 0.6,
          },
        });

        lockTl
          .fromTo(".contact-line-top", { x: -48 }, { x: 0, ease: "none" }, 0)
          .fromTo(".contact-line-bottom", { x: 48 }, { x: 0, ease: "none" }, 0);

        const ledgerTl = gsap.timeline({
          defaults: { duration: 0.7, ease: "power3.out" },
          scrollTrigger: {
            trigger: ".contact-ledger",
            start: "top 84%",
            once: true,
          },
        });

        ledgerTl
          .from(".contact-ledger", { y: 30, opacity: 0, duration: 0.8 })
          .from(".contact-channel-row", { x: -16, opacity: 0, stagger: 0.07 }, "-=0.5")
          .from(".contact-form-field", { y: 18, opacity: 0, stagger: 0.07 }, "<0.08");
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden border-b border-border py-28 sm:py-36"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Centered High-Impact Closing Banner inspired by reference */}
        <div className="contact-banner mx-auto max-w-4xl text-center">
          <p className="contact-eyebrow font-mono text-xs uppercase tracking-[0.26em] text-fog">
            Next Step · Available for Projects &amp; Roles
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.5rem,7vw,5.5rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-ivory">
            <span className="contact-line-top block overflow-hidden pb-[0.06em] will-change-transform">
              <span className="contact-title-line block will-change-transform">
                BUILT TO PERFORM.
              </span>
            </span>
            <span className="contact-line-bottom mt-1 block overflow-hidden pb-[0.06em] text-ivory/90 will-change-transform">
              <span className="contact-title-line block will-change-transform">
                READY TO SHIP.
              </span>
            </span>
          </h2>
          <p className="contact-sub mx-auto mt-5 max-w-xl text-balance text-base leading-relaxed text-mist sm:text-lg">
            Have a software engineering role, a business system, or a custom website in mind? Reach out directly or send a project brief below.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            {waHref && (
              <div className="contact-banner-cta">
                <Magnetic strength={0.25}>
                  <Button asChild size="lg" variant="primary">
                    <a href={waHref} target="_blank" rel="noreferrer">
                      <FaWhatsapp className="h-4 w-4" /> Start on WhatsApp
                    </a>
                  </Button>
                </Magnetic>
              </div>
            )}
            <div className="contact-banner-cta">
              <Magnetic strength={0.25}>
                <Button asChild size="lg" variant="outline">
                  <a href={SOCIAL_LINKS.email}>
                    <FiMail className="h-4 w-4" /> Email Directly
                  </a>
                </Button>
              </Magnetic>
            </div>
          </div>
        </div>

        {/* Architectural 2-Column Direct Contact & Form Ledger */}
        <div className="contact-ledger mt-20 grid grid-cols-1 border border-border bg-void/65 backdrop-blur-sm lg:grid-cols-[0.42fr_0.58fr]">
          {/* Left Column: Direct Channels */}
          <div className="flex flex-col justify-between border-b border-border p-7 sm:p-10 lg:border-b-0 lg:border-r">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-fog">
                01 · Direct Channels
              </p>
              <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight text-ivory">
                Get In Touch
              </h3>
              <p className="mt-2.5 text-justify text-sm leading-relaxed text-mist">
                Prefer direct communication? Connect via email, WhatsApp, or professional networks.
              </p>

              <div className="mt-8 divide-y divide-border border-y border-border font-mono text-xs">
                <a
                  href={SOCIAL_LINKS.email}
                  className="contact-channel-row flex items-center justify-between py-4 text-mist transition-colors hover:text-ivory"
                >
                  <span className="uppercase tracking-[0.16em] text-fog">Email</span>
                  <span className="inline-flex items-center gap-1.5 text-ivory">
                    {PERSONAL.email} <FiArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>

                {waHref && (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-channel-row flex items-center justify-between py-4 text-mist transition-colors hover:text-ivory"
                  >
                    <span className="uppercase tracking-[0.16em] text-fog">WhatsApp</span>
                    <span className="inline-flex items-center gap-1.5 text-ivory">
                      +60 16-349 5594 <FiArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </a>
                )}

                <div className="contact-channel-row flex items-center justify-between py-4">
                  <span className="uppercase tracking-[0.16em] text-fog">Location</span>
                  <span className="text-mist">{PERSONAL.location}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-2">
              <Magnetic strength={0.3}>
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-sm border border-border bg-tint text-mist transition-colors hover:border-ivory hover:text-ivory"
                >
                  <FiGithub className="h-4 w-4" />
                </a>
              </Magnetic>
              <Magnetic strength={0.3}>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-sm border border-border bg-tint text-mist transition-colors hover:border-ivory hover:text-ivory"
                >
                  <FiLinkedin className="h-4 w-4" />
                </a>
              </Magnetic>
              <Magnetic strength={0.3}>
                <a
                  href={SOCIAL_LINKS.email}
                  aria-label="Email"
                  className="flex h-11 w-11 items-center justify-center rounded-sm border border-border bg-tint text-mist transition-colors hover:border-ivory hover:text-ivory"
                >
                  <FiMail className="h-4 w-4" />
                </a>
              </Magnetic>
              {waHref && (
                <Magnetic strength={0.3}>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="WhatsApp"
                    className="flex h-11 w-11 items-center justify-center rounded-sm border border-border bg-tint text-mist transition-colors hover:border-ivory hover:text-ivory"
                  >
                    <FaWhatsapp className="h-4 w-4" />
                  </a>
                </Magnetic>
              )}
            </div>
          </div>

          {/* Right Column: Contact Form (Preserving field names: name, email, title, message, time) */}
          <form ref={formRef} onSubmit={handleSubmit} className="p-7 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-fog">
              02 · Send a Message
            </p>

            <div className="contact-form-field mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contact-name">Name</Label>
                <Input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-email">Email</Label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@email.com"
                  required
                />
              </div>
            </div>

            <div className="contact-form-field mt-6 space-y-2">
              <Label htmlFor="contact-title">Subject</Label>
              <Input id="contact-title" name="title" placeholder="What's this about?" required />
            </div>

            <div className="contact-form-field mt-6 space-y-2">
              <Label htmlFor="contact-message">Message</Label>
              <Textarea
                id="contact-message"
                name="message"
                placeholder="Tell me about your project or opportunity…"
                required
              />
            </div>

            <input type="hidden" name="time" />

            <input
              type="text"
              name={HONEYPOT_FIELD}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />

            <div className="contact-form-field mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Magnetic strength={0.25}>
                <Button type="submit" size="lg" variant="primary" disabled={status === "sending"}>
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" /> Send Message
                    </>
                  )}
                </Button>
              </Magnetic>

              {status !== "idle" && status !== "sending" && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-center gap-2 text-sm ${
                    status === "success" ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  {status === "success" ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="h-4 w-4 shrink-0" />
                  )}
                  {message}
                </motion.p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

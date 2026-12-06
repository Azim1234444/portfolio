import { useRef } from "react";
import { gsap, useGSAP, MOTION_MEDIA } from "@/utils/gsap";
import profileVisionImg from "@/assets/images/profile-vision.webp";
import { PERSONAL } from "@/constants";

/**
 * Frameless transparent smart-glasses portrait with calm 3D idle breathing,
 * live emerald/cyan optical lens sweeps, glowing titanium rim trace, and
 * cursor-reactive lens reflections.
 */
export function VisionPortrait() {
  const cardRef = useRef<HTMLDivElement>(null);
  const pointerSpotRef = useRef<SVGGElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_MEDIA.motion, () => {
        // Serene, barely-perceptible 3D breathing & micro chin-lift
        gsap.to(".vision-idle-rig", {
          y: -2.5,
          rotationX: 1.8,
          scale: 1.008,
          transformPerspective: 900,
          transformOrigin: "50% 92%",
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // Continuous React Vision–style optical light sweep inside both lenses
        const sweepTl = gsap.timeline({ repeat: -1, repeatDelay: 1.4 });
        sweepTl
          .fromTo(
            ".vision-sweep",
            { attr: { x: 24 }, opacity: 0 },
            { attr: { x: 105 }, opacity: 0.95, duration: 2.1, ease: "power2.inOut" }
          )
          .to(".vision-sweep", { opacity: 0, duration: 0.45 }, "-=0.45");

        // Glowing cyan/emerald light pulse tracing around the titanium frame rims
        gsap.fromTo(
          ".vision-rim-trace",
          { strokeDashoffset: 60 },
          {
            strokeDashoffset: -60,
            duration: 3.6,
            repeat: -1,
            ease: "none",
          }
        );

        gsap.to(".vision-rim-glow", {
          opacity: 0.92,
          duration: 2.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // Ambient emerald/cyan optical waveguide pulse
        gsap.to(".vision-ambient-glow", {
          opacity: 0.78,
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // Cursor-reactive specular reflection on hover
        const card = cardRef.current;
        const spot = pointerSpotRef.current;
        if (!card || !spot) return;

        const spotX = gsap.quickTo(spot, "x", { duration: 0.35, ease: "power3.out" });
        const spotY = gsap.quickTo(spot, "y", { duration: 0.35, ease: "power3.out" });

        const onPointerMove = (e: PointerEvent) => {
          const rect = card.getBoundingClientRect();
          const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
          spotX(nx * 9);
          spotY(ny * 5);
        };

        const onPointerEnter = () => {
          gsap.to(spot, { opacity: 0.95, duration: 0.35, ease: "power2.out" });
        };

        const onPointerLeave = () => {
          spotX(0);
          spotY(0);
          gsap.to(spot, { opacity: 0.35, duration: 0.5, ease: "power2.out" });
        };

        card.addEventListener("pointermove", onPointerMove);
        card.addEventListener("pointerenter", onPointerEnter);
        card.addEventListener("pointerleave", onPointerLeave);

        return () => {
          card.removeEventListener("pointermove", onPointerMove);
          card.removeEventListener("pointerenter", onPointerEnter);
          card.removeEventListener("pointerleave", onPointerLeave);
        };
      });
    },
    { scope: cardRef }
  );

  return (
    <div ref={cardRef} className="group relative aspect-[3/4] w-full">
      <div className="vision-idle-rig h-full w-full will-change-transform">
        <div className="about-portrait-img relative h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]">
          <img
            src={profileVisionImg}
            alt={`${PERSONAL.name} wearing smart glasses`}
            className="h-full w-full object-contain object-center"
          />

          {/* Pixel-aligned SVG optical lens waves & glowing titanium frame rim */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden
            className="pointer-events-none absolute inset-0 h-full w-full mix-blend-screen"
          >
            <defs>
              <clipPath id="azim-lenses-clip">
                {/* Main near left lens inner contour */}
                <path d="M 52.3 36.2 Q 59.8 34.7 67.3 36.7 Q 67.4 41.6 64.5 45.3 Q 59.5 46.2 53.7 45.0 Q 51.8 41.0 52.3 36.2 Z" />
                {/* Far right lens inner contour */}
                <path d="M 71.5 36.9 Q 77.6 35.4 83.4 37.3 Q 83.8 41.8 81.9 45.2 Q 77.5 46.3 74.1 45.0 Q 71.2 41.6 71.5 36.9 Z" />
              </clipPath>

              <linearGradient id="vision-rim-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#34d399" stopOpacity="1" />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.9" />
              </linearGradient>

              <filter id="vision-rim-bloom" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="1.15" />
              </filter>

              <linearGradient id="vision-sweep-grad" x1="0%" y1="0%" x2="100%" y2="25%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0" />
                <stop offset="35%" stopColor="#10b981" stopOpacity="0.48" />
                <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.88" />
                <stop offset="72%" stopColor="#a7f3d0" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
              </linearGradient>

              <radialGradient id="vision-ambient-grad" cx="28%" cy="32%" r="65%">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.52" />
                <stop offset="48%" stopColor="#06b6d4" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
              </radialGradient>

              <radialGradient id="vision-spot-grad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.72" />
                <stop offset="45%" stopColor="#22d3ee" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </radialGradient>

              <filter id="vision-blur" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="0.9" />
              </filter>
            </defs>

            <g clipPath="url(#azim-lenses-clip)">
              {/* Breathing emerald/cyan optical waveguide glow */}
              <rect
                className="vision-ambient-glow"
                x="50"
                y="33"
                width="36"
                height="16"
                fill="url(#vision-ambient-grad)"
                opacity="0.32"
              />

              {/* Animated sweeping holographic light band */}
              <rect
                className="vision-sweep"
                x="24"
                y="31"
                width="24"
                height="22"
                fill="url(#vision-sweep-grad)"
                filter="url(#vision-blur)"
                transform="skewX(-18)"
                opacity="0"
              />

              {/* Cursor-reactive optical reflection spot */}
              <g ref={pointerSpotRef} opacity="0.35">
                <ellipse
                  cx="59.5"
                  cy="40.5"
                  rx="7.5"
                  ry="5.2"
                  fill="url(#vision-spot-grad)"
                  filter="url(#vision-blur)"
                />
                <ellipse
                  cx="77.5"
                  cy="40.8"
                  rx="5.5"
                  ry="4.2"
                  fill="url(#vision-spot-grad)"
                  filter="url(#vision-blur)"
                />
              </g>
            </g>

            {/* Glowing cyan/emerald rim light tracing the titanium glasses frame */}
            <g className="vision-rim-glow" opacity="0.45">
              {/* Soft outer bloom */}
              <path
                className="vision-rim-trace"
                d="M 52.1 36.1 Q 59.8 34.5 67.5 36.6 Q 67.6 41.7 64.6 45.5 Q 59.5 46.4 53.5 45.2 Q 51.6 41.0 52.1 36.1 Z"
                fill="none"
                stroke="url(#vision-rim-grad)"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeDasharray="22 38"
                filter="url(#vision-rim-bloom)"
              />
              <path
                className="vision-rim-trace"
                d="M 71.3 36.8 Q 77.6 35.2 83.6 37.2 Q 84.0 41.9 82.0 45.4 Q 77.5 46.5 74.0 45.2 Q 71.0 41.6 71.3 36.8 Z"
                fill="none"
                stroke="url(#vision-rim-grad)"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeDasharray="16 44"
                filter="url(#vision-rim-bloom)"
              />
              <path
                className="vision-rim-trace"
                d="M 31.2 39.8 L 51.8 36.2"
                fill="none"
                stroke="url(#vision-rim-grad)"
                strokeWidth="1.1"
                strokeLinecap="round"
                strokeDasharray="12 48"
                filter="url(#vision-rim-bloom)"
              />

              {/* Crisp razor-thin neon core */}
              <path
                className="vision-rim-trace"
                d="M 52.1 36.1 Q 59.8 34.5 67.5 36.6 Q 67.6 41.7 64.6 45.5 Q 59.5 46.4 53.5 45.2 Q 51.6 41.0 52.1 36.1 Z"
                fill="none"
                stroke="#a5f3fc"
                strokeWidth="0.48"
                strokeLinecap="round"
                strokeDasharray="22 38"
              />
              <path
                className="vision-rim-trace"
                d="M 71.3 36.8 Q 77.6 35.2 83.6 37.2 Q 84.0 41.9 82.0 45.4 Q 77.5 46.5 74.0 45.2 Q 71.0 41.6 71.3 36.8 Z"
                fill="none"
                stroke="#a5f3fc"
                strokeWidth="0.42"
                strokeLinecap="round"
                strokeDasharray="16 44"
              />
              <path
                className="vision-rim-trace"
                d="M 31.2 39.8 L 51.8 36.2"
                fill="none"
                stroke="#a5f3fc"
                strokeWidth="0.38"
                strokeLinecap="round"
                strokeDasharray="12 48"
              />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

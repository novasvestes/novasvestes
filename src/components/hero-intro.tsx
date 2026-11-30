"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

// Entrada do hero em uma timeline do GSAP, e parallax suave da cena ao rolar.
// Classes usadas: .hero-line (titulo, sobe da mascara), .hero-fade (textos), .scene-enter (pecas da cena).
// Com prefers-reduced-motion: so fade, sem deslocamento.
export function HeroIntro({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".hero-line", { yPercent: 115, duration: 0.9, stagger: 0.09 })
          .from(".hero-fade", { opacity: 0, y: 16, duration: 0.7, stagger: 0.06 }, "-=0.5")
          .from(".scene-enter", { opacity: 0, y: 28, duration: 0.8, stagger: 0.12 }, "-=0.6");

        gsap.to(".scene", {
          yPercent: -6,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.from([".hero-line", ".hero-fade", ".scene-enter"], { opacity: 0, duration: 0.4, stagger: 0.04 });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

// Faixa de frases da marca em loop. Acelera com a velocidade do scroll e inverte
// quando o scroll sobe. Tecnica adaptada de I:\treinamentos\solid\north-face (so a logica).
// Com prefers-reduced-motion: a faixa fica parada.
const frases = ["Vista a fé", "Viva o propósito", "Nova Vestes³", "Pai · Filho · Espírito Santo"];

export function Marquee() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const loop = gsap.to(".mq-track", { xPercent: -50, duration: 32, ease: "none", repeat: -1 });

        ScrollTrigger.create({
          onUpdate: (self) => {
            const v = gsap.utils.clamp(-5, 5, self.getVelocity() / 300);
            const dir = v < 0 ? -1 : 1;
            gsap.to(loop, { timeScale: dir * (1 + Math.abs(v)), duration: 0.2, overwrite: true });
            gsap.to(loop, { timeScale: dir, duration: 1, delay: 0.25 });
          },
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  const linha = (
    <div className="flex shrink-0 items-center">
      {frases.map((f) => (
        <span
          key={f}
          className="flex items-center gap-8 pr-8 text-[9vw] font-light tracking-tight whitespace-nowrap md:text-[4.5vw]"
        >
          {f}
          <span className="h-[0.18em] w-[0.18em] rotate-45 bg-[#111111]" />
        </span>
      ))}
    </div>
  );

  return (
    <div ref={ref} className="overflow-hidden border-y border-black/80 bg-[#f7f5f0] py-4" aria-hidden>
      <div className="mq-track flex w-max will-change-transform">
        {linha}
        {linha}
      </div>
    </div>
  );
}

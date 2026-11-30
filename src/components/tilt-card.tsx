"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

// Card que inclina com o ponteiro (GSAP quickTo). So mouse com ponteiro fino.
// O reflexo de luz segue --gx/--gy, que so afetam o pseudo-elemento do proprio card.
export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.set(el, { transformPerspective: 800, transformOrigin: "50% 50%" });
      const rx = gsap.quickTo(el, "rotationX", { duration: 0.4, ease: "power3.out" });
      const ry = gsap.quickTo(el, "rotationY", { duration: 0.4, ease: "power3.out" });

      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        rx((0.5 - y) * 8);
        ry((x - 0.5) * 8);
        el.style.setProperty("--gx", `${x * 100}%`);
        el.style.setProperty("--gy", `${y * 100}%`);
      };
      const leave = () => {
        rx(0);
        ry(0);
      };

      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`tilt ${className}`}>
      {children}
    </div>
  );
}

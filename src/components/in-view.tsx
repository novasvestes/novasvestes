"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Adiciona a classe "is-in" uma unica vez, quando o bloco entra na tela.
// As animacoes em CSS (globals.css) dependem dessa classe. Sem JS, o conteudo fica no estado final.
export function InView({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // "armed" esconde os filhos so quando o JS esta ativo. Sem JS, o conteudo fica visivel.
    el.classList.add("armed");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Abertura cinematografica: a rolagem "toca" um video fatiado em quadros.
// Um <canvas> fixo na tela desenha o quadro equivalente ao progresso da rolagem
// dentro da secao (altura = `altura`). Os momentos de texto aparecem por faixa de progresso.
// Mecanismo adaptado da skill Site Cinematografico (licenca de uso para sites de clientes).
// Com prefers-reduced-motion: o quadro fica parado no primeiro e os textos so trocam por fade.

export type Momento = {
  de: number; // progresso inicial (0 a 1)
  ate: number; // progresso final (0 a 1)
  posicao?: "esquerda" | "direita" | "centro";
  children: ReactNode;
};

type Props = {
  total: number;
  desktop: string; // padrao com {n}, ex.: /cinema/desktop/f_{n}.webp
  mobile: string;
  poster: string;
  altura?: string;
  momentos: Momento[];
};

export function CineScroll({ total, desktop, mobile, poster, altura = "420vh", momentos }: Props) {
  const secao = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const sec = secao.current;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!sec || !cv || !ctx) return;

    const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const celular = matchMedia("(max-width: 760px)").matches;
    const padrao = celular ? mobile : desktop;
    const src = (i: number) => padrao.replace("{n}", String(i + 1).padStart(4, "0"));
    const quadros: (HTMLImageElement | undefined)[] = new Array(total);
    const blocos = [...sec.querySelectorAll<HTMLElement>("[data-momento]")];
    let atual = 0;
    let desenhado = -1;
    let raf = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let vivo = true;

    const pronto = (i: number) => {
      const q = quadros[i];
      return !!q && q.complete && q.naturalWidth > 0;
    };

    const maisProximo = (i: number) => {
      for (let d = 0; d < total; d++) {
        if (i - d >= 0 && pronto(i - d)) return i - d;
        if (i + d < total && pronto(i + d)) return i + d;
      }
      return -1;
    };

    const desenhar = (i: number, forcar = false) => {
      const j = maisProximo(i);
      if (j < 0 || (j === desenhado && !forcar)) return;
      const img = quadros[j]!;
      const cw = cv.width;
      const ch = cv.height;
      const escala = Math.max(cw / img.naturalWidth, ch / img.naturalHeight); // "cover"
      const w = img.naturalWidth * escala;
      const h = img.naturalHeight * escala;
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
      desenhado = j;
    };

    const carregar = (i: number) => {
      if (quadros[i]) return;
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        if (vivo && (Math.round(atual) === i || desenhado === -1)) desenhar(i, true);
      };
      img.src = src(i);
      quadros[i] = img;
    };

    // Carrega em passadas (1 a cada 8, depois 4, 2, 1) para cobrir o filme inteiro cedo.
    carregar(0);
    if (!reduzir) {
      const fila: number[] = [];
      for (const passo of [8, 4, 2, 1]) for (let i = 0; i < total; i += passo) if (!fila.includes(i)) fila.push(i);
      let k = 0;
      const lote = () => {
        for (let n = 0; n < 6 && k < fila.length; n++) carregar(fila[k++]);
        if (vivo && k < fila.length) timer = setTimeout(lote, 40);
      };
      lote();
    }

    const ajustar = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(cv.clientWidth * dpr);
      cv.height = Math.round(cv.clientHeight * dpr);
      desenhar(Math.round(atual), true);
    };

    const progresso = () => {
      const r = sec.getBoundingClientRect();
      const curso = sec.offsetHeight - innerHeight;
      return Math.min(1, Math.max(0, -r.top / (curso || 1)));
    };

    const marcarMomentos = (p: number) => {
      for (const b of blocos) {
        const de = Number(b.dataset.de);
        const ate = Number(b.dataset.ate);
        b.dataset.ativo = String(p >= de && (p < ate || (ate >= 1 && p >= 1)));
      }
      sec.dataset.andou = String(p > 0.02);
    };

    const quadro = () => {
      const alvo = progresso() * (total - 1);
      atual += (alvo - atual) * 0.2; // suaviza: sensacao de filme, nao de slide
      if (Math.abs(alvo - atual) < 0.05) atual = alvo;
      desenhar(Math.round(atual));
      marcarMomentos(atual / (total - 1));
      raf = requestAnimationFrame(quadro);
    };

    const aoRolarReduzido = () => marcarMomentos(progresso());

    addEventListener("resize", ajustar);
    ajustar();
    if (reduzir) {
      addEventListener("scroll", aoRolarReduzido, { passive: true });
      aoRolarReduzido();
    } else {
      raf = requestAnimationFrame(quadro);
    }

    return () => {
      vivo = false;
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      removeEventListener("resize", ajustar);
      removeEventListener("scroll", aoRolarReduzido);
    };
  }, [total, desktop, mobile]);

  const lugar = {
    esquerda: "md:left-[6vw] md:right-auto",
    direita: "md:right-[6vw] md:left-auto",
    centro: "md:left-1/2 md:right-auto md:-translate-x-1/2 md:text-center",
  };

  return (
    <section ref={secao} className="cine relative" style={{ height: altura }} data-andou="false">
      <div
        className="sticky top-0 h-svh overflow-hidden bg-[#F2EBDD] bg-cover bg-center"
        style={{ backgroundImage: `url(${poster})` }}
      >
        <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        <div className="cine-vinheta pointer-events-none absolute inset-0" />

        {momentos.map((m, i) => (
          <div
            key={i}
            data-momento=""
            data-de={m.de}
            data-ate={m.ate}
            data-ativo={i === 0 ? "true" : "false"}
            className={`cine-momento absolute inset-x-4 bottom-[8svh] max-w-md rounded-sm bg-[#F2EBDD]/75 p-6 text-[#171717] backdrop-blur-md md:inset-x-auto md:top-1/2 md:bottom-auto md:-translate-y-1/2 md:p-8 ${lugar[m.posicao ?? "esquerda"]}`}
          >
            {m.children}
          </div>
        ))}

        <div className="cine-dica pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-xs tracking-[0.3em] text-[#171717]/60 uppercase">
          role
        </div>
      </div>
    </section>
  );
}

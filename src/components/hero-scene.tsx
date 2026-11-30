import Image from "next/image";

// Cena do hero feita em codigo, com as fotos da propria marca.
// Estrutura: cada peca de entrada (.scene-enter) e um wrapper, para o GSAP animar
// sem brigar com os loops em CSS (.scene-float, .scene-swing, .scene-drop) que usam transform.
// Entrada: components/hero-intro.tsx. Loops: globals.css.
export function HeroScene() {
  return (
    <div className="scene relative mx-auto aspect-[4/5] w-full max-w-sm" aria-hidden="true">
      {/* Celular */}
      <div className="scene-enter absolute inset-x-[14%] inset-y-[6%]">
        <div className="scene-phone h-full overflow-hidden rounded-[2.2rem] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.12)] ring-1 ring-black/5">
          <div className="grid h-full grid-cols-2 content-start gap-2 p-3 pt-8">
            {["postagem2", "postagem3", "postagem4", "postagem6"].map((n, i) => (
              <div key={n} className="scene-float relative aspect-[3/4] overflow-hidden rounded-xl" style={{ "--d": `${i * -1.2}s` } as React.CSSProperties}>
                <Image src={`/img/postagens/${n}.jpg`} alt="" fill sizes="120px" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cards que saem do celular e flutuam */}
      <div className="scene-enter absolute -left-2 top-[18%] h-20 w-16">
        <div className="scene-float h-full w-full overflow-hidden rounded-lg bg-white shadow-[0_12px_30px_rgba(0,0,0,0.12)]" style={{ "--d": "-0.6s" } as React.CSSProperties}>
          <Image src="/img/postagens/postagem7.jpg" alt="" fill sizes="64px" className="object-cover" />
        </div>
      </div>
      <div className="scene-enter absolute -right-1 top-[46%] h-24 w-[4.5rem]">
        <div className="scene-float relative h-full w-full overflow-hidden rounded-lg bg-white shadow-[0_12px_30px_rgba(0,0,0,0.12)]" style={{ "--d": "-2.1s" } as React.CSSProperties}>
          <Image src="/img/postagens/postagem8.jpg" alt="" fill sizes="72px" className="object-cover" />
        </div>
      </div>

      {/* Cabide com peca balancando */}
      <div className="scene-enter absolute left-1/2 top-[-2%] w-[42%] -translate-x-1/2">
        <div className="scene-swing">
          <svg viewBox="0 0 80 40" className="mx-auto block h-8 w-full overflow-visible" fill="none" stroke="#111111" strokeWidth="2" strokeLinecap="round">
            <path d="M40 4 a4 4 0 1 1 4 -4" transform="translate(0 2)" />
            <path d="M40 8 V16" />
            <path d="M2 36 L40 18 L78 36" />
          </svg>
          <div className="relative mx-auto aspect-[3/4] w-[85%] overflow-hidden rounded-lg shadow-[0_12px_30px_rgba(0,0,0,0.12)]">
            <Image src="/img/postagens/postagem5.jpg" alt="" fill sizes="160px" className="object-cover" />
          </div>
        </div>
      </div>

      {/* Sacola: a peca cai dentro dela em loop */}
      <div className="scene-enter absolute bottom-0 left-1/2 w-[46%] -translate-x-1/2">
        <div className="scene-drop relative mx-auto aspect-[3/4] w-[70%] overflow-hidden rounded-md shadow-[0_8px_20px_rgba(0,0,0,0.12)]">
          <Image src="/img/postagens/postagem1.jpg" alt="" fill sizes="100px" className="object-cover" />
        </div>
        <div className="relative -mt-3 h-16 rounded-b-xl rounded-t-sm bg-[#f4f1ea] shadow-[0_12px_28px_rgba(0,0,0,0.14)]">
          <div className="absolute inset-x-0 top-0 h-2 bg-black/5" />
        </div>
      </div>
    </div>
  );
}

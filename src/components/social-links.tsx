// Botoes de redes sociais. Usados na faixa da home e na barra flutuante lateral.
// Os icones usam as cores originais de cada marca. Borda e fundo ficam por conta de quem usa.
import { Magnetic } from "./magnetic";

export const redes = [
  { nome: "Instagram", href: "https://instagram.com/novasvestes_3" },
  { nome: "WhatsApp", href: "https://wa.me/5511977838899" },
  // Facebook fica escondido ate ter o link oficial: basta preencher o href.
  { nome: "Facebook", href: "" },
] as const;

type Nome = (typeof redes)[number]["nome"];

// idBase: id unico do gradiente do Instagram, para cada lugar da pagina ter o seu.
function IconeInstagram({ idBase }: { idBase: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" strokeWidth="1.8" aria-hidden="true">
      <defs>
        <linearGradient id={`${idBase}-ig`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#feda75" />
          <stop offset="25%" stopColor="#fa7e1e" />
          <stop offset="50%" stopColor="#d62976" />
          <stop offset="75%" stopColor="#962fbf" />
          <stop offset="100%" stopColor="#4f5bd5" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke={`url(#${idBase}-ig)`} />
      <circle cx="12" cy="12" r="4" stroke={`url(#${idBase}-ig)`} />
      <circle cx="17.5" cy="6.5" r="1" fill={`url(#${idBase}-ig)`} stroke="none" />
    </svg>
  );
}

function IconeWhatsApp() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" strokeWidth="1.8" aria-hidden="true">
      <path d="M20.5 3.5A11 11 0 0 0 3.6 17L2 22l5.1-1.6A11 11 0 1 0 20.5 3.5z" stroke="#25D366" />
      <path d="M8.5 9.5c0 3 3 6 6 6l1-1.2-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z" fill="#25D366" stroke="none" />
    </svg>
  );
}

function IconeFacebook() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="#1877F2" />
      <path d="M13.2 17.5v-5h1.8l.3-2.1h-2.1V9.2c0-.6.2-1 1.1-1h1.1V6.3c-.2 0-.9-.1-1.7-.1-1.7 0-2.8 1-2.8 2.9v1.6H9.2v2.1h1.7v5z" fill="#1877F2" stroke="none" />
    </svg>
  );
}

function Icone({ nome, idBase }: { nome: Nome; idBase: string }) {
  if (nome === "Instagram") return <IconeInstagram idBase={idBase} />;
  if (nome === "WhatsApp") return <IconeWhatsApp />;
  return <IconeFacebook />;
}

// Linha horizontal, para a faixa da home.
export function RedesHorizontal({ tema = "claro" }: { tema?: "claro" | "escuro" }) {
  // Escuro: fundo preto, borda creme da primeira dobra (#f7f5f0). O icone mantem a cor da marca.
  const cor = tema === "escuro" ? "bg-black ring-[#f7f5f0] hover:bg-[#f7f5f0]/10" : "ring-black/15 hover:bg-black/5";
  return (
    <ul className="flex gap-3">
      {redes.filter((r) => r.href).map((r) => (
        <li key={r.nome}>
          <Magnetic>
            <a
              href={r.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={r.nome}
              className={`press flex h-11 w-11 items-center justify-center rounded-full ring-1 transition-colors duration-200 ${cor}`}
            >
              <Icone nome={r.nome} idBase="faixa" />
            </a>
          </Magnetic>
        </li>
      ))}
    </ul>
  );
}

// Barra vertical flutuante na lateral direita (so em telas medias ou maiores).
export function RedesFlutuante() {
  return (
    <nav
      aria-label="Redes sociais"
      className="fixed right-5 top-1/2 z-50 hidden -translate-y-1/2 md:block"
    >
      <ul className="flex flex-col gap-3 rounded-full bg-black p-2 shadow-[0_12px_32px_rgba(0,0,0,0.18)] ring-1 ring-[#f7f5f0]">
        {redes.filter((r) => r.href).map((r) => (
          <li key={r.nome}>
            <Magnetic forca={0.25}>
              <a
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={r.nome}
                className="press flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-[#f7f5f0] transition-colors duration-200 hover:bg-[#f7f5f0]/10"
              >
                <Icone nome={r.nome} idBase="flutuante" />
              </a>
            </Magnetic>
          </li>
        ))}
      </ul>
    </nav>
  );
}

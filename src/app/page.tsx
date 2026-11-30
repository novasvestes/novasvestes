import Image from "next/image";
import { CineScroll } from "@/components/cine-scroll";
import { Marquee } from "@/components/marquee";
import { RedesFlutuante, RedesHorizontal } from "@/components/social-links";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SmoothScroll } from "@/components/smooth-scroll";
import { TiltCard } from "@/components/tilt-card";

const produtos = [
  { nome: "Conjunto Jeans", preco: "R$ 199,90", img: "/img/postagens/postagem1.jpg" },
  { nome: "Blusa Nata", preco: "R$ 129,90", img: "/img/postagens/postagem2.jpg" },
  { nome: "Vestido Evangélico", preco: "R$ 249,90", img: "/img/postagens/postagem3.jpg" },
  { nome: "Conjunto Social", preco: "R$ 299,90", img: "/img/postagens/postagem4.jpg" },
  { nome: "Acessórios", preco: "A partir de R$ 49,90", img: "/img/postagens/postagem5.jpg" },
  { nome: "Moletom Careca", preco: "R$ 179,90", img: "/img/postagens/postagem6.jpg" },
  { nome: "Regata Esportiva", preco: "R$ 89,90", img: "/img/postagens/postagem7.jpg" },
  { nome: "Viseira", preco: "R$ 69,90", img: "/img/postagens/postagem8.jpg" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f7f5f0] text-[#111111]">
      <SmoothScroll />
      <header className="border-b border-black/10 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#topo" className="relative block h-12 w-32" aria-label="Início Nova Vestes³">
            <Image
              src="/img/logo/logo.jpg"
              alt="Nova Vestes³"
              fill
              sizes="128px"
              className="object-contain"
              priority
            />
          </a>
          <nav className="hidden gap-8 text-sm tracking-wide md:flex">
            <a href="#produtos" className="hover:underline">Produtos</a>
            <a href="#sobre" className="hover:underline">Sobre</a>
            <a href="#redes" className="hover:underline">Redes</a>
          </nav>
        </div>
      </header>

      <main id="topo">
        <CineScroll
          total={160}
          desktop="/cinema/desktop/f_{n}.webp"
          mobile="/cinema/mobile/f_{n}.webp"
          poster="/cinema/desktop/f_0001.webp"
          momentos={[
            {
              de: 0,
              ate: 0.28,
              posicao: "esquerda",
              children: (
                <>
                  <h1 className="text-5xl font-light tracking-tight md:text-6xl">Vista a fé.</h1>
                  <p className="mt-4 text-sm leading-relaxed text-[#171717]/70">
                    <sup>³</sup>Trindade: Pai, Filho e Espírito Santo. Cada peça é expressão de fé.
                  </p>
                </>
              ),
            },
            {
              de: 0.36,
              ate: 0.64,
              posicao: "direita",
              children: (
                <>
                  <p className="text-xs tracking-[0.3em] text-[#513728] uppercase">Algodão premium</p>
                  <h2 className="mt-3 text-3xl font-light tracking-tight">Toque macio, caimento perfeito.</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#171717]/70">
                    Tecido de alta qualidade, resistente e durável. Feito para o seu dia a dia.
                  </p>
                </>
              ),
            },
            {
              de: 0.72,
              ate: 1,
              posicao: "esquerda",
              children: (
                <>
                  <h2 className="text-4xl font-light tracking-tight md:text-5xl">Viva o propósito.</h2>
                  <a
                    href="#produtos"
                    className="press mt-6 inline-flex items-center gap-2 bg-[#171717] px-6 py-3 text-sm tracking-wide text-[#F2EBDD]"
                  >
                    Ver catálogo <span aria-hidden>→</span>
                  </a>
                </>
              ),
            },
          ]}
        />

        <Marquee />

        <section id="sobre" className="bg-white px-6 py-20">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
            <div className="space-y-6 leading-relaxed text-black/80">
              <h2 className="text-3xl font-light tracking-tight text-[#111111]">Moda que Transforma</h2>
              <p>
                Mais do que vestir uma mensagem, acreditamos em viver aquilo que vestimos. Quando
                conhecemos verdadeiramente a Deus, algo começa a mudar dentro de nós. Ele transforma
                nosso coração, renova nossa mente e nos ensina a enxergar a vida de uma nova maneira.
                Essa transborda em nossas atitudes, escolhas, palavras e na forma como nos relacionamos
                com as pessoas.
              </p>
              <p>
                O nome Nova Vestes³ carrega essa essência: uma nova vida, uma nova maneira de caminhar
                e um coração moldado por Cristo. O nosso símbolo — o número 3 — representa a Trindade: a
                base de nossa fé e a razão de tudo o que fazemos.
              </p>
            </div>
            <ScrollReveal className="grid grid-cols-4 gap-2">
              {produtos.map((p) => (
                <div key={p.img} className="reveal-item relative aspect-[3/4] overflow-hidden bg-black/5">
                  <Image src={p.img} alt={p.nome} fill sizes="120px" className="object-cover" />
                </div>
              ))}
            </ScrollReveal>
          </div>
        </section>

        <section id="produtos" className="px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-light tracking-tight">Catálogo Nova Vestes³</h2>
            <p className="mt-2 text-black/60">Cada peça carrega um propósito</p>
            <ScrollReveal className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
              {produtos.map((p) => (
                <article key={p.img} className="reveal-item card bg-white">
                  <TiltCard className="h-full">
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <Image
                        src={p.img}
                        alt={p.nome}
                        fill
                        sizes="(min-width: 768px) 25vw, 50vw"
                        className="card-img object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium">{p.nome}</h3>
                      <p className="mt-1 text-sm text-black/70">{p.preco}</p>
                      <a
                        href="#redes"
                        className="group press mt-3 inline-flex items-center gap-1 text-sm underline underline-offset-4"
                      >
                        Ver detalhes
                        <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                          →
                        </span>
                      </a>
                    </div>
                  </TiltCard>
                </article>
              ))}
            </ScrollReveal>
          </div>
        </section>

        <section id="redes" className="bg-black px-6 py-5 text-white">
          <div className="mx-auto grid max-w-6xl items-center gap-6 md:grid-cols-3">
            <Image
              src="/img/logo/logo_fundo_preto.png"
              alt="Nova Vestes³ — Vista a fé, viva o propósito"
              width={150}
              height={104}
              className="justify-self-center md:justify-self-start"
            />
            <p className="text-center text-sm text-white/70">
              Somos benditos por Deus e pelas comunidades que nos sustentam
            </p>
            <div className="justify-self-center md:justify-self-end">
              <RedesHorizontal tema="escuro" />
            </div>
          </div>
        </section>
      </main>

      <RedesFlutuante />
    </div>
  );
}

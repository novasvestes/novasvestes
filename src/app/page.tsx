import Image from "next/image";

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

const contato = {
  instagram: "https://instagram.com/novasvestes_3",
  instagramLabel: "@novasvestes_3",
  whatsappHref: "https://wa.me/5511977838899",
  whatsappLabel: "+55 11 97783-8899",
  email: "contato@novasvestes3.com.br",
  endereco: "Av. Zezé Diogo, 611 · Itabaiana-SE",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f7f5f0] text-[#111111]">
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
            <a href="#contato" className="hover:underline">Contato</a>
          </nav>
        </div>
      </header>

      <main id="topo">
        <section className="px-6 py-20 text-center">
          <h1 className="text-5xl font-light tracking-tight md:text-6xl">
            Nova Vestes<sup className="text-2xl">³</sup>
          </h1>
          <p className="mt-6 text-xl tracking-wide md:text-2xl">Vista a fé. Viva o propósito.</p>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-black/60">
            <sup>³</sup>Trindade: Pai, Filho e Espírito Santo · Cada peça é expressão de fé · Quando Deus
            transforma o interior, o exterior reflete essa mudança
          </p>
        </section>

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
            <div className="grid grid-cols-4 gap-2">
              {produtos.map((p) => (
                <div key={p.img} className="relative aspect-[3/4] overflow-hidden bg-black/5">
                  <Image src={p.img} alt={p.nome} fill sizes="120px" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="produtos" className="px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-light tracking-tight">Catálogo Nova Vestes³</h2>
            <p className="mt-2 text-black/60">Cada peça carrega um propósito</p>
            <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
              {produtos.map((p, i) => (
                <article
                  key={p.img}
                  className="card reveal bg-white"
                  style={{ "--i": i } as React.CSSProperties}
                >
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
                    <a href="#contato" className="press mt-3 inline-block text-sm underline underline-offset-4">
                      Ver detalhes
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#111111] px-6 py-16 text-center text-white">
          <div className="mx-auto max-w-2xl">
            <p className="text-lg">Somos benditos por Deus e pelas comunidades que nos sustentam</p>
          </div>
        </section>

        <section id="contato" className="px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-light tracking-tight">Contato</h2>
            <ul className="mt-8 grid gap-4 text-lg md:grid-cols-2">
              <li>
                WhatsApp:{" "}
                <a href={contato.whatsappHref} className="underline underline-offset-4">
                  {contato.whatsappLabel}
                </a>
              </li>
              <li>
                E-mail:{" "}
                <a href={`mailto:${contato.email}`} className="underline underline-offset-4">
                  {contato.email}
                </a>
              </li>
              <li>
                Instagram:{" "}
                <a href={contato.instagram} className="underline underline-offset-4">
                  {contato.instagramLabel}
                </a>
              </li>
              <li>Endereço: {contato.endereco}</li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/10 bg-white px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center text-sm text-black/60">
          <div className="relative h-16 w-40">
            <Image src="/img/logo/logo.jpg" alt="Nova Vestes³" fill sizes="160px" className="object-contain" />
          </div>
          <p>
            Nova Vestes³ · {contato.endereco} · <sup>³</sup>Trindade: Pai, Filho e Espírito Santo
          </p>
          <p>© 2026 Nova Vestes³</p>
        </div>
      </footer>
    </div>
  );
}

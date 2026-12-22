import type { Metadata } from "next";
import Link from "next/link";
import { BotaoSexta } from "@/components/blog/qa-lab/botao-sexta";
import { Cabecalho } from "@/components/blog/qa-lab/cabecalho";
import { CartazArtigo } from "@/components/blog/qa-lab/cartaz-artigo";
import { Grito } from "@/components/blog/qa-lab/grito";
import { Pontilhado } from "@/components/blog/qa-lab/arte";
import { Rodape } from "@/components/blog/qa-lab/rodape";
import { destaques, rotas } from "@/lib/blog/qa-lab";
import "./qa-lab.css";

const descricao = "Ferramenta qualquer um aprende. QA que pensa criticamente é raro. Artigos sobre teste de software.";

export const metadata: Metadata = {
  title: "Blog",
  description: descricao,
  alternates: { canonical: rotas.home },
  openGraph: { title: "Blog do QA Lab", description: descricao, type: "website", locale: "pt_BR" },
};

function Regua() {
  return (
    <svg aria-hidden="true" width="100%" height="22" className="regua">
      <defs><pattern id="regua" width="100" height="22" patternUnits="userSpaceOnUse">
        <path d="M1 0V22" stroke="var(--salvia)" strokeWidth="2" />
        <path d="M11 0V9M21 0V9M31 0V9M41 0V9M51 0V15M61 0V9M71 0V9M81 0V9M91 0V9" stroke="var(--salvia-escura)" strokeWidth="1.5" />
      </pattern></defs>
      <rect width="100%" height="22" fill="url(#regua)" />
    </svg>
  );
}

export default function BlogHome() {
  const [principal, segundo, terceiro] = destaques;
  return (
    // O blog novo é só em português, mesmo com o site em inglês.
    <div className="qa-lab" lang="pt-BR">
      <Cabecalho />
      <main>
        <section className="abertura">
          <h1>
            <span className="bloco tom-salvia abertura-cima">
              <Pontilhado />
              <Grito as="span" linhas={["Ferramenta", "qualquer um", "aprende."]} />
            </span>{" "}
            <span className="bloco tom-fundo abertura-baixo">
              <Grito as="span" linhas={["QA que pensa", "criticamente", "é raro."]} />
            </span>
          </h1>
          <BotaoSexta />
        </section>

        <section id="artigos" className="leituras">
          <Regua />
          <div className="miolo leituras-titulo"><Grito linhas={["Leia antes", "do deploy"]} /></div>
          <div className="cartazes">
            <CartazArtigo artigo={principal} tom="bug" principal />
            <CartazArtigo artigo={segundo} tom="salvia-escura" />
            <CartazArtigo artigo={terceiro} tom="elevado" />
          </div>
          <div className="miolo leituras-todos"><Link href={rotas.artigos} className="botao botao-claro">Ver todos os artigos</Link></div>
        </section>
      </main>
      <Rodape />
    </div>
  );
}

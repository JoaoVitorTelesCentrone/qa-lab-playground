import { Icone, Pontilhado } from "@/components/blog/qa-lab/arte";
import { Grito } from "@/components/blog/qa-lab/grito";
import "@/app/blog/qa-lab.css";

/** Divide o título em duas linhas de tamanho parecido, em qualquer idioma. */
function duasLinhas(titulo: string) {
  const palavras = titulo.split(" ");
  const cortes = palavras.slice(1).map((_, i) => [palavras.slice(0, i + 1).join(" "), palavras.slice(i + 1).join(" ")]);
  const maior = (linhas: string[]) => Math.max(...linhas.map((linha) => linha.length));
  return cortes.sort((a, b) => maior(a) - maior(b))[0] ?? [titulo];
}

/** Abertura das páginas internas: título no bloco sálvia e um cartão no painel âmbar. */
export function Abertura({ titulo, children, cartao }: { titulo: string; children: React.ReactNode; cartao: React.ReactNode }) {
  return <div className="qa-lab">
    <header className="abertura">
      <div className="bloco tom-salvia fe-abre">
        <Pontilhado />
        <h1><Grito as="span" linhas={duasLinhas(titulo)} /></h1>
        {children}
      </div>
      <div className="bloco tom-bug fe-fila">
        <Pontilhado />
        <Icone nome="besouro-escuro" className="fe-besouro" />
        <div className="fe-cartao">{cartao}</div>
      </div>
    </header>
  </div>;
}

/** Título grande de seção, fora dos blocos. */
export function TituloSecao({ id, titulo, texto }: { id: string; titulo: React.ReactNode; texto?: React.ReactNode }) {
  return <div className="pg-titulo">
    <h2 id={id}>{titulo}</h2>
    {texto && <p>{texto}</p>}
  </div>;
}

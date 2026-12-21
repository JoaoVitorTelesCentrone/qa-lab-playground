import Link from "next/link";
import { rotas, type DestaqueBlog } from "@/lib/blog/qa-lab";
import { Icone, Pontilhado } from "./arte";
import { Grito } from "./grito";

type CartazArtigoProps = { artigo: DestaqueBlog; tom: "bug" | "salvia-escura" | "elevado"; principal?: boolean };

export function CartazArtigo({ artigo, tom, principal }: CartazArtigoProps) {
  const className = `bloco cartaz tom-${tom}${principal ? " cartaz-principal" : ""}`;
  const conteudo = <>
    {principal && <Pontilhado />}
    <Icone nome={artigo.icone} className="cartaz-icone" />
    <Grito as="h3" linhas={artigo.linhas} />
    <span className="etiqueta">{artigo.tema}, {artigo.minutos} min</span>
  </>;
  if (artigo.rascunho) return <div className={className}>{conteudo}</div>;
  return <Link href={rotas.artigo(artigo.slug)} className={className}>{conteudo}</Link>;
}

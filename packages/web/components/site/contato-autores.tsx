import { ArrowUpRight, Linkedin } from "lucide-react";
import { projectAuthors } from "@/content/site";
import { getT } from "@/lib/i18n/server";

/** LinkedIn de cada autor, lado a lado, para o cartão da Abertura quando o cadastro está fora do ar. */
export async function ContatoAutores() {
  const t = await getT();
  return <ul>{projectAuthors.map((person) => <li key={person.name}>
    <a href={person.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="size-5" aria-hidden="true" /><span className="fe-nome">{t(person.name)}</span><ArrowUpRight className="ml-auto size-5" aria-hidden="true" /><span className="sr-only">{t("(abre em nova aba)")}</span></a>
  </li>)}</ul>;
}

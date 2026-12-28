import { ContatoAutores } from "@/components/site/contato-autores";
import { getT } from "@/lib/i18n/server";

/** No lugar do formulário quando o banco não responde. */
export async function DesafioIndisponivel() {
  const t = await getT();
  return <>
    <h2>{t("Quer receber os desafios?")}</h2>
    <p>{t("O cadastro pelo site está fora do ar. Mande uma mensagem no LinkedIn e a gente coloca você na lista.")}</p>
    <ContatoAutores />
  </>;
}

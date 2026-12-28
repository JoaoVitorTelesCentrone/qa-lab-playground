import type { Metadata } from "next";
import { DesafioForm } from "@/components/desafio/desafio-form";
import { Loja } from "@/components/desafio/loja";
import { Relatorio } from "@/components/desafio/relatorio";
import { Abertura, TituloSecao } from "@/components/site/abertura";
import { container } from "@/components/site/page-kit";
import { getT } from "@/lib/i18n/server";
import { translateMetadata } from "@/lib/i18n/translate";
import { waitlistAvailable } from "@/lib/mentorship/waitlist-availability";
import "../desafio.css";

const baseMetadata: Metadata = {
  title: "Desafio 1: ache os 3 bugs da loja",
  description: "Uma loja de treino com 3 bugs plantados. Leia as regras, investigue e escreva o report.",
  // Só chega aqui quem recebeu o link.
  robots: { index: false, follow: false },
};

export async function generateMetadata() {
  return translateMetadata(baseMetadata, await getT());
}

const regras = [
  "Cada produto aceita de 1 a 5 unidades.",
  "O cupom QA10 dá 10% de desconto sobre os produtos.",
  "O frete custa R$ 15. É grátis quando os produtos, já com o desconto, somam R$ 100 ou mais.",
  "Total = produtos - desconto + frete.",
];

export default async function DesafioLojaPage() {
  const [t, available] = await Promise.all([getT(), waitlistAvailable()]);
  return <main>
    <Abertura titulo={t("Ache os 3 bugs desta loja")} cartao={<>
      <h2>{t("As regras da loja")}</h2>
      <ol>{regras.map((regra, index) => <li key={regra} className="pg-passo">
        <span className="fe-ordem" aria-hidden="true">{index + 1}</span><span className="ds-regra">{t(regra)}</span>
      </li>)}</ol>
    </>}>
      <p>{t("Tudo que fugir das regras é bug. São 3, e nenhum precisa de código para achar.")}</p>
      <a href="#loja" className="botao">{t("Ir para a loja")}</a>
    </Abertura>

    <div className="qa-lab"><Loja /></div>

    <div className={container}>
      <section aria-labelledby="report-title" className="pb-16 sm:pb-24">
        <TituloSecao id="report-title" titulo={t("Achou? Prove.")} texto={t("Escreva um report por bug, de um jeito que outra pessoa consiga repetir sem falar com você. Guarde para comparar com a solução que vai no próximo e-mail.")} />
        <Relatorio />
      </section>
    </div>

    {available && <div className="qa-lab"><section className="bloco tom-salvia ds-proximo" aria-label={t("Receber os próximos desafios")}>
      <div className="fe-cartao"><DesafioForm titulo={t("Recebeu de um amigo? Pegue o próximo.")} /></div>
    </section></div>}
  </main>;
}

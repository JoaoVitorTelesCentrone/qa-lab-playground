import type { Metadata } from "next";
import { DesafioForm } from "@/components/desafio/desafio-form";
import { DesafioIndisponivel } from "@/components/desafio/desafio-indisponivel";
import { Abertura, TituloSecao } from "@/components/site/abertura";
import { container } from "@/components/site/page-kit";
import { getT } from "@/lib/i18n/server";
import { translateMetadata } from "@/lib/i18n/translate";
import { waitlistAvailable } from "@/lib/mentorship/waitlist-availability";
import { normalizeWaitlistAttribution } from "@/lib/mentorship/waitlist-request";
import { cn } from "@/lib/utils";
import "./desafio.css";

const baseMetadata: Metadata = {
  title: "Um desafio de QA por semana",
  description: "Toda semana, um desafio prático de QA no seu e-mail: achar bugs, automatizar um fluxo, melhorar uma tela. O primeiro abre na hora.",
  alternates: { canonical: "/desafio-da-semana" },
};

export async function generateMetadata() {
  return translateMetadata(baseMetadata, await getT());
}

const tipos = [
  { cor: "bg-[#F2A93B]", titulo: "Ache o bug", texto: "Uma tela com erros plantados e as regras de como ela deveria funcionar. Você investiga e prova." },
  { cor: "bg-[#B7C4A1]", titulo: "Automatize", texto: "Um fluxo pequeno para testar com a ferramenta que você quiser, sem o teste quebrar à toa." },
  { cor: "bg-[#EEF0E4]", titulo: "Melhore", texto: "Uma tela que funciona, mas podia ser melhor. Você escolhe o que mudar primeiro e explica por quê." },
];

const passos = [
  { titulo: "Você recebe o desafio", texto: "Um por semana, no e-mail, com o link da página onde ele acontece." },
  { titulo: "Resolve no seu tempo", texto: "A ideia é caber em uns 30 minutos. Não precisa de conta nem instalar nada para começar." },
  { titulo: "Compara com a nossa solução", texto: "No e-mail seguinte vai como a gente resolveu e o que costuma passar batido." },
];

type Query = Record<string, string | string[] | undefined>;
const first = (value: string | string[] | undefined) => normalizeWaitlistAttribution(Array.isArray(value) ? value[0] : value);

export default async function DesafioPage({ searchParams }: { searchParams: Promise<Query> }) {
  const [t, query, available] = await Promise.all([getT(), searchParams, waitlistAvailable()]);
  const attribution = { source: first(query.utm_source), medium: first(query.utm_medium), campaign: first(query.utm_campaign) };

  return <main className="pb-16 sm:pb-24">
    <Abertura titulo={t("Um desafio de QA por semana")} cartao={available
      ? <DesafioForm titulo={t("Comece por uma loja com 3 bugs")} attribution={attribution} primeiroDesafio="/desafio-da-semana/loja" />
      : <DesafioIndisponivel />}>
      <p>{t("Pratique QA de verdade: ache o bug, automatize, melhore. Chega no seu e-mail, e o primeiro abre na hora.")}</p>
    </Abertura>

    <div className={container}>
      <section aria-labelledby="tipos-title">
        <TituloSecao id="tipos-title" titulo={t("O que chega para você")} />
        <ul className="grid gap-4 md:grid-cols-3">{tipos.map((item) => <li key={item.titulo} className={cn("pg-cartaz", item.cor)}>
          <h3>{t(item.titulo)}</h3>
          <p className="leading-7">{t(item.texto)}</p>
        </li>)}</ul>
      </section>

      <section aria-labelledby="passos-title">
        <TituloSecao id="passos-title" titulo={t("Como funciona")} />
        <ol className="border-b border-border">{passos.map((passo, index) => <li key={passo.titulo} className="flex gap-6 border-t border-border py-6 sm:gap-10">
          <span className="font-display w-10 shrink-0 text-5xl leading-none text-brand-accent" aria-hidden="true">{index + 1}</span>
          <div>
            <h3 className="text-xl font-semibold">{t(passo.titulo)}</h3>
            <p className="mt-2 max-w-2xl leading-7 text-muted-foreground">{t(passo.texto)}</p>
          </div>
        </li>)}</ol>
      </section>
    </div>
  </main>;
}

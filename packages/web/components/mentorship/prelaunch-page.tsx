import Image from "next/image";
import { Linkedin } from "lucide-react";
import { MentorshipWaitlistForm } from "@/app/mentoria/lista-de-interesse/waitlist-form";
import { Abertura, TituloSecao } from "@/components/site/abertura";
import { ContatoAutores } from "@/components/site/contato-autores";
import { container, focusRing } from "@/components/site/page-kit";
import { mentoria } from "@/content/mentoria";
import { projectAuthors } from "@/content/site";
import { getT } from "@/lib/i18n/server";
import { message } from "@/lib/i18n/translate";
import { waitlistAvailable } from "@/lib/mentorship/waitlist-availability";
import { normalizeWaitlistAttribution } from "@/lib/mentorship/waitlist-request";
import { cn } from "@/lib/utils";

const CORES = ["bg-[#F2A93B]", "bg-[#B7C4A1]", "bg-[#EEF0E4]"];
type Query = Record<string, string | string[] | undefined>;
const first = (value: string | string[] | undefined) => Array.isArray(value) ? value[0] : value;

/** Mentoria antes da primeira turma: posicionamento, quem conduz e lista de interesse. */
export async function MentorshipPrelaunchPage({ query }: { query: Query }) {
  const t = await getT();
  const available = await waitlistAvailable();
  const attribution = {
    source: normalizeWaitlistAttribution(first(query.utm_source)),
    medium: normalizeWaitlistAttribution(first(query.utm_medium)),
    campaign: normalizeWaitlistAttribution(first(query.utm_campaign)),
  };

  return <main className="pb-16 sm:pb-24">
    <Abertura titulo={t(mentoria.title)} cartao={<div id="lista" className="scroll-mt-24">
      {available ? <MentorshipWaitlistForm available attribution={attribution} /> : <>
        <h2>{t("Quer saber da primeira turma?")}</h2>
        <p>{t("O cadastro pelo site está fora do ar. Mande uma mensagem no LinkedIn e a gente avisa você.")}</p>
        <ContatoAutores />
      </>}
    </div>}>
      <p>{t(mentoria.intro)}</p>
    </Abertura>

    <div className={container}>
      <section aria-labelledby="situacoes-title">
        <TituloSecao id="situacoes-title" titulo={t("Você já passou por isso?")} texto={t("Nenhuma ferramenta responde essas perguntas por você. É aqui que a mentoria trabalha.")} />
        <ul className="grid gap-4 md:grid-cols-3">{mentoria.situations.map((item, index) => <li key={item.title} className={cn("pg-cartaz", CORES[index])}>
          <h3>{t(item.title)}</h3>
          <p className="flex-1 leading-7">{t(item.scene)}</p>
          <p className="font-bold leading-6">{t(item.question)}</p>
        </li>)}</ul>
      </section>

      <section aria-labelledby="temas-title">
        <TituloSecao id="temas-title" titulo={t("O que a gente trabalha")} />
        <dl className="grid gap-x-12 sm:grid-cols-2">{mentoria.topics.map((item) => <div key={item.title} className="border-t border-border py-6">
          <dt className="text-xl font-semibold">{t(item.title)}</dt>
          <dd className="mt-2 leading-7 text-muted-foreground">{t(item.text)}</dd>
        </div>)}</dl>
      </section>

      <section aria-labelledby="mentores-title">
        <TituloSecao id="mentores-title" titulo={t("Quem conduz")} />
        <ul className="grid gap-4 md:grid-cols-2">{projectAuthors.map((person) => <li key={person.name} className="flex flex-col rounded-sm bg-card p-5 sm:p-6">
          <div className="flex items-center gap-4">
            <Image src={person.photo} alt={message(t, "Foto de {0}", t(person.name))} width={80} height={80} unoptimized className="size-16 rounded-full border-2 border-brand-accent object-cover sm:size-20" />
            <div>
              <h3 className="text-2xl font-semibold leading-tight">{t(person.name)}</h3>
              <p className="mt-1 text-sm font-medium text-brand-accent">{t("Mentor")}</p>
            </div>
          </div>
          {person.shortBio && <p className="mt-4 leading-7 text-muted-foreground">{t(person.shortBio)}</p>}
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className={cn("mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-4 text-sm font-semibold hover:text-brand-accent", focusRing)}><Linkedin className="size-4" aria-hidden="true" />{message(t, "LinkedIn de {0}", person.name)}<span className="sr-only">{t("(abre em nova aba)")}</span></a>
        </li>)}</ul>
      </section>

      <section aria-labelledby="duvidas-title">
        <TituloSecao id="duvidas-title" titulo={t("Antes de entrar na lista")} />
        <dl className="max-w-3xl divide-y divide-border border-y border-border">{mentoria.faq.map((item) => <div key={item.q} className="py-6">
          <dt className="text-lg font-semibold">{t(item.q)}</dt>
          <dd className="mt-2 leading-7 text-muted-foreground">{t(item.a)}</dd>
        </div>)}</dl>
        <a href="#lista" className={cn("mt-8 inline-flex min-h-12 items-center rounded-md bg-primary px-6 font-bold text-primary-foreground hover:bg-primary/90", focusRing)}>{t("Entrar na lista de interesse")}</a>
      </section>
    </div>
  </main>;
}

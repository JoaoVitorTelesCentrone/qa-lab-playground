"use client";
import { useT } from "@/components/i18n/language-provider";


// Rodapé: mapa do site. Quem chega ao fim de uma página encontra aqui o
// caminho para as outras áreas do acervo, para quem faz o QA Lab e para os
// canais do projeto.
//
// Client component por causa de uma coisa só: a lista de rotas sem rodapé.
// O catálogo de Labs é uma tela de duas colunas com a coluna da esquerda fixa,
// e uma faixa de links no fim da rolagem competia com ela.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { OnboardingLink } from "@/components/onboarding/floating-onboarding";
import { LABS_ENABLED, MENTORSHIP_ENABLED } from "@/lib/product/features";
import { author, authorNames, qaLab } from "@/content/site";
import { temMolduraPropria } from "@/lib/blog/qa-lab";

/** Rotas que renderizam sem rodapé. Comparação exata: /labs/101 continua com ele. */
const WITHOUT_FOOTER = ["/labs"];

const linkClass = "inline-flex min-h-10 items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  const t = useT();
  return <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{children}<ArrowUpRight className="size-3.5" aria-hidden="true" /><span className="sr-only"> {t(" (abre em nova aba)")}</span></a>;
}

export function SiteFooter() {
  const t = useT();
  const pathname = usePathname() ?? "/";
  if (WITHOUT_FOOTER.includes(pathname) || temMolduraPropria(pathname)) return null;

  return (
    <footer className="mt-8 bg-background">
      <div className="relative isolate overflow-hidden bg-[#F2A93B] text-[#14160F]">
        {/* eslint-disable-next-line @next/next/no-img-element -- ilustração decorativa em SVG */}
        <img src="/texturas/pontilhado-escuro.svg" alt="" className="absolute bottom-0 left-0 -z-10 h-1/2 w-full object-cover object-bottom opacity-60" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icones/besouro-escuro.svg" alt="" className="absolute -right-10 -top-10 -z-10 size-40 -rotate-[32deg] sm:size-80" />
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <p className="font-display text-6xl uppercase leading-[0.95] sm:text-8xl">{t("Achou um")}<br />{t("bug aqui?")}</p>
          <a href={qaLab.linkedin} target="_blank" rel="noopener noreferrer" className="font-display mt-7 inline-flex min-h-16 items-center rounded bg-[#14160F] px-7 text-2xl uppercase text-[#EEF0E4] hover:bg-[#1E2118]">{t("Conta pra gente")}<span className="sr-only"> {t(" (abre em nova aba)")}</span></a>
        </div>
      </div>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-5 py-12 sm:px-8 md:grid-cols-[minmax(0,1.4fr)_repeat(2,minmax(0,1fr))]">
        <div className="col-span-2 max-w-sm md:col-span-1">
          <Link href="/" className="inline-flex min-h-11 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" aria-label={t("QA Lab, início")}>
            <svg width="26" height="30" viewBox="0 0 26 30" aria-hidden="true"><path d="M8 0h10v3h-2v8l9 15a2.6 2.6 0 0 1-2.3 4H3.3A2.6 2.6 0 0 1 1 26l9-15V3H8z" fill="var(--field-green)" /></svg>
            <span className="font-display text-3xl leading-none text-foreground">{t("QA Lab")}</span>
          </Link>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{t("Artigos, guias de ferramentas e referências para estudar qualidade de software com base em evidência.")}</p>
          <p className="mt-3 text-sm text-muted-foreground">{t("Feito por ")}<Link href={author.aboutHref} className="font-semibold text-foreground underline-offset-4 hover:text-brand-accent hover:underline">{t(authorNames)}</Link>.</p>
        </div>

        <nav aria-label={t("Rodapé: conteúdo")}>
          <h2 className="text-xl text-foreground">{t("Conteúdo")}</h2>
          <ul className="mt-2 grid">
            <li><Link href="/blog" className={linkClass}>{t("Blog")}</Link></li>
            <li><Link href="/ferramentas" className={linkClass}>{t("Ferramentas")}</Link></li>
            <li><Link href="/biblioteca" className={linkClass}>{t("Biblioteca")}</Link></li>
            <li><Link href="/explorar" className={linkClass}>{t("Explorar o acervo")}</Link></li>
            <li><Link href="/desafio-da-semana" className={linkClass}>{t("Desafio da semana")}</Link></li>
            {LABS_ENABLED && <li><OnboardingLink className={linkClass}>{t("Primeiros passos")}</OnboardingLink></li>}
            {MENTORSHIP_ENABLED && <li><Link href="/planos" className={linkClass}>{t("Planos")}</Link></li>}
            <li><Link href="/mentoria" className={linkClass}>{t("Mentoria")}</Link></li>
          </ul>
        </nav>

        <nav aria-label={t("Rodapé: projeto")}>
          <h2 className="text-xl text-foreground">{t("Projeto")}</h2>
          <ul className="mt-2 grid">
            <li><Link href={author.aboutHref} className={linkClass}>{t("Sobre")}</Link></li>
            <li><ExternalLink href={qaLab.linkedin}>{t("LinkedIn")}</ExternalLink></li>
            <li><ExternalLink href={author.links.github}>{t("GitHub")}</ExternalLink></li>
            <li><Link href="/privacidade" className={linkClass}>{t("Privacidade")}</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-5 py-4 text-xs text-muted-foreground sm:px-8">© {t(new Date().getFullYear())} {t(" QA Lab")}</p>
      </div>
    </footer>
  );
}

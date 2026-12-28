import { getT } from "@/lib/i18n/server";
import { message } from "@/lib/i18n/translate";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bug, CalendarClock, Clock3, Github, Linkedin } from "lucide-react";
import { author, authorNames, projectAuthors, qaLab } from "@/content/site";
import { challenge, formatRelease, isSolutionReleased } from "@/lib/authority/challenge";
import { featuredLabs, latestPost, projects } from "@/lib/authority/content";
import { formatDate } from "@/lib/blog-posts";
import { LABS_ENABLED } from "@/lib/product/features";
import { allPosts, getLocalizedPosts } from "@/lib/blog/all-posts";
import { getLibraryStats } from "@/lib/reference-library";
import { toolGuides } from "@/lib/tool-guides";
import { MentoriaCta } from "@/components/authority/mentoria-cta";
import { DesafioCta } from "@/components/desafio/desafio-cta";
import { SectionHeading, container, focusRing } from "@/components/site/page-kit";
import { cn } from "@/lib/utils";
import { Icone, Pontilhado } from "@/components/blog/qa-lab/arte";
import { Grito } from "@/components/blog/qa-lab/grito";
import "@/app/blog/qa-lab.css";

// Home do site de autoridade: o que há no acervo, quem faz e onde acompanhar.
// Todo o conteúdo vem de content/ (site.ts, featured-labs.json, challenge.json,
// projects.json) e dos posts do blog.

const TONS = ["bug", "salvia", "papel", "salvia-escura"] as const;

const external = (href: string) => /^https?:\/\//.test(href);

/** O acervo como sumário: cada linha é uma área, com quantos itens ela tem hoje. */
const contents = () => [
  { href: "/blog", title: "Artigos", count: allPosts.length, text: "Textos práticos sobre testes, investigação de bugs e as decisões que fazem um produto ser confiável." },
  { href: "/ferramentas", title: "Guias de ferramentas", count: toolGuides.length, text: "Documentação oficial, cursos gratuitos e vídeos selecionados das ferramentas que o mercado de QA usa." },
  { href: "/biblioteca", title: "Biblioteca de QA", count: getLibraryStats().total, text: "Livros, artigos fundamentais, normas e pesquisa recente, com trilhas de leitura e citações prontas." },
  ...(projects.length ? [{ href: "/explorar?tipo=projeto#resultados", title: "Projetos", count: projects.length, text: "O que foi construído, as tecnologias usadas e as perguntas que ajudam a avaliar a qualidade de cada projeto." }] : []),
];

async function AuthorsCard() {
  const t = await getT();
  return <div className="lp-autores">
    <Link href={author.aboutHref} data-testid="author-byline" className="lp-autores-quem">
      <span className="lp-fotos">{projectAuthors.map((person) => <Image key={person.name} src={person.photo} alt={message(t, "Foto de {0}", t(person.name))} width={160} height={160} priority unoptimized />)}</span>
      <span className="lp-feito">{t("Feito por")}</span>
      <span className="lp-nomes">{t(authorNames)}</span>
      <span className="lp-conheca">{t("Conheça quem faz o QA Lab ")}<ArrowRight className="size-4" aria-hidden="true" /></span>
    </Link>
    <a href={qaLab.linkedin} target="_blank" rel="noopener noreferrer" className="lp-linkedin"><Linkedin className="size-4" aria-hidden="true" />{t("Siga o QA Lab no LinkedIn ")}<ArrowUpRight className="size-4" aria-hidden="true" /><span className="sr-only">{t("(abre em nova aba)")}</span></a>
  </div>;
}

/** Linhas do grito da abertura, em cima (sálvia) e embaixo (fundo). */
const HERO = {
  content: { pt: [["Qualidade", "de software,"], ["do teste ao", "processo."]], en: [["Software", "quality,"], ["from testing", "to process."]] },
  labs: { pt: [["Labs práticos", "de QA"], ["com bugs", "reais."]], en: [["Hands-on", "QA labs"], ["with real", "bugs."]] },
} as const;

export async function AuthorityHome() {
  const t = await getT();
  const post = latestPost(getLocalizedPosts(t.locale));
  const released = isSolutionReleased(challenge);

  const [cima, baixo] = HERO[LABS_ENABLED ? "labs" : "content"][t.locale === "en" ? "en" : "pt"];

  return <main>
    <div className="qa-lab">
      <section aria-labelledby="hero-title" className="abertura">
        <div className="lp-texto">
          <h1 id="hero-title">
            <span className="bloco tom-salvia abertura-cima"><Pontilhado /><Grito as="span" linhas={[...cima]} /></span>{" "}
            <span className="bloco tom-fundo abertura-baixo"><Grito as="span" linhas={[...baixo]} /></span>
          </h1>
          <div className="lp-chamada">
            <p>{t(LABS_ENABLED ? "Todo lab tem um modo correto e um modo com bug. Ligue o bug, encontre, prove e escreva o relatório." : "Artigos, guias de ferramentas e referências científicas para estudar QA com base em evidência e discutir qualidade com o time.")}</p>
            <div data-onboarding="home-cta" className="lp-botoes">
              {LABS_ENABLED ? <>
                <Link href="/labs" data-event="start_lab" className="botao botao-claro">{t("Começar um lab ")}</Link>
                <Link href="/desafio" className="botao lp-contorno">{t("Desafio da semana")}</Link>
              </> : <>
                <Link href="/explorar" className="botao botao-claro">{t("Explorar o acervo ")}</Link>
                <Link href="/ferramentas" className="botao lp-contorno">{t("Ver os guias de ferramentas")}</Link>
              </>}
            </div>
          </div>
        </div>
        <div className="bloco tom-bug sexta-painel lp-painel">
          <Pontilhado />
          <Icone nome="besouro-escuro" className="sexta-besouro" urgente />
          <AuthorsCard />
        </div>
      </section>

      {!LABS_ENABLED && <section aria-labelledby="contents-title" className="leituras">
        <div className="miolo lp-titulo">
          <h2 id="contents-title">{t("O que você encontra aqui")}</h2>
          <p>{t("Qualidade de software é mais que executar testes: é fazer boas perguntas, escolher o que vale verificar e comunicar riscos.")}</p>
        </div>
        <ul className="cartazes">{contents().map((item, index) => <li key={item.href} className="contents">
          <Link href={item.href} className={`bloco cartaz lp-cartaz tom-${TONS[index % TONS.length]}`}>
            <span className="lp-numero">{item.count}</span>
            <span className="lp-nome">{t(item.title)}</span>
            <span className="lp-resumo">{t(item.text)}</span>
          </Link>
        </li>)}</ul>
      </section>}
    </div>

    <div className={cn(container, "grid gap-20 py-16 sm:py-24")}>
      {LABS_ENABLED && <section aria-labelledby="featured-title">
        <SectionHeading id="featured-title" title={t("Escolha um bug para caçar")} href="/labs" linkLabel={t("Todos os labs")} />
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">{featuredLabs.map((lab) => <li key={lab.href} className="flex flex-col rounded-lg border border-border bg-card p-5">
          <span className="text-sm font-medium text-brand-accent">{t(lab.track)}</span>
          <h3 className="mt-2 text-lg font-semibold leading-snug">{t(lab.title)}</h3>
          <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{t(lab.summary)}</p>
          <div className="mt-4 flex flex-wrap gap-x-5">
            <Link href={lab.href} data-event="start_lab" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold hover:text-brand-accent">{t("Abrir lab")}<ArrowRight className="size-4" aria-hidden="true" /></Link>
            {lab.bugHref && <Link href={lab.bugHref} data-event="start_lab" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-accent"><Bug className="size-4" aria-hidden="true" />{t("Modo bug")}</Link>}
          </div>
        </li>)}</ul>
      </section>}

      {LABS_ENABLED && <section aria-labelledby="challenge-title" className="rounded-xl border border-brand-accent/40 p-6 sm:p-8">
        <p className="text-sm font-medium text-brand-accent">{t("Desafio da semana · ")}{t(challenge.week)}</p>
        <h2 id="challenge-title" className="mt-2 text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl">{t(challenge.title)}</h2>
        <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">{t(challenge.summary)}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link href="/desafio" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-brand-accent px-5 text-sm font-bold text-primary-foreground hover:bg-brand-accent/90">{t("Encarar o desafio ")}<ArrowRight className="size-4" aria-hidden="true" /></Link>
          <span className="inline-flex items-center gap-2 text-sm text-muted-foreground"><CalendarClock className="size-4" aria-hidden="true" />{t(released ? "Solução publicada" : message(t, "Solução em {0}", t(formatRelease(challenge.solutionReleaseAt))))}</span>
        </div>
      </section>}

      {post && <section aria-labelledby="post-title">
        <SectionHeading id="post-title" title={t("Do blog")} description={t("O texto mais recente do acervo.")} href="/blog" linkLabel={t("Ler o blog")} />
        <Link href={`/blog/${post.slug}`} className={cn("group mt-8 grid gap-4 rounded-xl border border-border bg-card p-6 transition-colors hover:border-brand-accent/60 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10", focusRing)}>
          <span className="min-w-0">
            <span className="block text-balance text-2xl font-semibold leading-snug tracking-[-0.025em] group-hover:text-brand-accent sm:text-3xl">{t(post.titulo)}</span>
            <span className="mt-3 block max-w-2xl text-pretty leading-7 text-muted-foreground">{t(post.resumo)}</span>
            <span className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted-foreground">
              {post.publishedAt && <span>{t(formatDate(post.publishedAt, t.locale))}</span>}
              <span className="inline-flex items-center gap-1.5"><Clock3 className="size-4" aria-hidden="true" />{post.tempoLeitura} {t(" min de leitura")}</span>
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent">{t("Ler artigo ")}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
        </Link>
      </section>}

      {projects.length > 0 && <section aria-labelledby="projects-title">
        <SectionHeading id="projects-title" title={t("O que a gente construiu")} />
        <ul className="mt-8 divide-y divide-border border-y border-border">{projects.map((project) => <li key={project.slug} className="grid gap-4 py-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10">
          <div className="min-w-0">
            <h3 className="text-xl font-semibold tracking-[-0.02em]">{t(project.name)}</h3>
            <p className="mt-1 text-sm font-medium text-brand-accent">{t(project.tagline)}</p>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">{t(project.description)}</p>
            {project.stack.length > 0 && <ul aria-label={t("Tecnologias")} className="mt-4 flex flex-wrap gap-1.5">{project.stack.map((item) => <li key={item} className="rounded border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground">{t(item)}</li>)}</ul>}
          </div>
          <div className="flex flex-wrap items-start gap-x-5 lg:flex-col lg:items-end">
            {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold hover:text-brand-accent"><Github className="size-4" aria-hidden="true" />{t("Código no GitHub")}<span className="sr-only"> {t(" (abre em nova aba)")}</span></a>}
            {project.demo && (external(project.demo)
              ? <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold hover:text-brand-accent">{t("Demo")}<ArrowUpRight className="size-4" aria-hidden="true" /></a>
              : project.demo !== "/" && <Link href={project.demo} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold hover:text-brand-accent">{t("Demo")}<ArrowRight className="size-4" aria-hidden="true" /></Link>)}
          </div>
        </li>)}</ul>
      </section>}
      <DesafioCta />
      <MentoriaCta />
    </div>
  </main>;
}

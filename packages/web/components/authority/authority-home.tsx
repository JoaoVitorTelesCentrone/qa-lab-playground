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
import { LinkedInCta } from "@/components/authority/linkedin-cta";
import { SectionHeading, buttonPrimary, buttonSecondary, container, displayTitle, focusRing } from "@/components/site/page-kit";
import { cn } from "@/lib/utils";

// Home do site de autoridade: o que há no acervo, quem faz e onde acompanhar.
// Todo o conteúdo vem de content/ (site.ts, featured-labs.json, challenge.json,
// projects.json) e dos posts do blog.

const external = (href: string) => /^https?:\/\//.test(href);

/** O acervo como sumário: cada linha é uma área, com quantos itens ela tem hoje. */
const contents = () => [
  { href: "/blog", title: "Artigos", count: allPosts.length, text: "Textos práticos sobre testes, investigação de bugs e as decisões que fazem um produto ser confiável." },
  { href: "/ferramentas", title: "Guias de ferramentas", count: toolGuides.length, text: "Documentação oficial, cursos gratuitos e vídeos selecionados das ferramentas que o mercado de QA usa." },
  { href: "/biblioteca", title: "Biblioteca de QA", count: getLibraryStats().total, text: "Livros, artigos fundamentais, normas e pesquisa recente, com trilhas de leitura e citações prontas." },
  { href: "/explorar?tipo=projeto#resultados", title: "Projetos", count: projects.length, text: "O que foi construído, as tecnologias usadas e as perguntas que ajudam a avaliar a qualidade de cada projeto." },
];

async function AuthorsCard() {
  const t = await getT();
  return <div className="rounded border-[6px] border-[#14160F] bg-[#F2A93B] p-6 shadow-[0_18px_0_#14160F] [--card:#F2A93B]">
    <Link href={author.aboutHref} data-testid="author-byline" className={cn("group block rounded-md", focusRing)}>
      <span className="flex -space-x-4">{projectAuthors.map((person) => <Image key={person.name} src={person.photo} alt={message(t, "Foto de {0}", t(person.name))} width={160} height={160} priority unoptimized className="size-20 rounded-full border-2 border-brand-accent bg-card object-cover ring-4 ring-card" />)}</span>
      <span className="mt-5 block text-sm text-muted-foreground">{t("Feito por")}</span>
      <span className="mt-1 block text-2xl font-semibold leading-tight tracking-[-0.03em] transition-colors group-hover:text-brand-accent">{t(authorNames)}</span>
      <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground group-hover:text-brand-accent">{t("Conheça quem faz o QA Lab ")}<ArrowRight className="size-4" aria-hidden="true" /></span>
    </Link>
    <a href={qaLab.linkedin} target="_blank" rel="noopener noreferrer" className={cn("mt-5 flex min-h-11 items-center gap-2 border-t border-border pt-5 text-sm font-semibold text-foreground hover:text-brand-accent", focusRing)}><Linkedin className="size-4" aria-hidden="true" />{t("Siga o QA Lab no LinkedIn ")}<ArrowUpRight className="size-4" aria-hidden="true" /><span className="sr-only">{t("(abre em nova aba)")}</span></a>
  </div>;
}

export async function AuthorityHome() {
  const t = await getT();
  const post = latestPost(getLocalizedPosts(t.locale));
  const released = isSolutionReleased(challenge);

  return <main>
    <section aria-labelledby="hero-title" className="qa-bloco">
      <div className={cn(container, "grid gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,1.6fr)_minmax(18rem,1fr)] lg:items-end")}>
        <div className="min-w-0">
          <h1 id="hero-title" className={displayTitle}>
            {LABS_ENABLED ? <>{t("Labs práticos de QA com ")}<span className="text-brand-accent">{t("bugs reais")}</span>{t(", feitos por um ")}{t(author.title)}</> : <>{t("Qualidade de software, ")}<span className="text-brand-accent">{t("do teste ao processo")}</span></>}
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-8 text-muted-foreground">{t(LABS_ENABLED ? "Todo lab tem um modo correto e um modo com bug. Ligue o bug, encontre, prove e escreva o relatório." : "Artigos, guias de ferramentas e referências científicas para estudar QA com base em evidência e discutir qualidade com o time.")}</p>
          <div data-onboarding="home-cta" className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {LABS_ENABLED ? <>
              <Link href="/labs" data-event="start_lab" className={buttonPrimary}>{t("Começar um lab ")}<ArrowRight className="size-4" aria-hidden="true" /></Link>
              <Link href="/desafio" className={buttonSecondary}><Bug className="size-4" aria-hidden="true" />{t("Desafio da semana")}</Link>
            </> : <>
              <Link href="/explorar" className={buttonPrimary}>{t("Explorar o acervo ")}<ArrowRight className="size-4" aria-hidden="true" /></Link>
              <Link href="/ferramentas" className={buttonSecondary}>{t("Ver os guias de ferramentas")}</Link>
            </>}
          </div>
        </div>
        <AuthorsCard />
      </div>
    </section>

    <div className={cn(container, "grid gap-20 py-16 sm:py-24")}>
      {!LABS_ENABLED && <section aria-labelledby="contents-title">
        <SectionHeading id="contents-title" title={t("O que você encontra aqui")} description={t("Qualidade de software é mais que executar testes: é fazer boas perguntas, escolher o que vale verificar e comunicar riscos.")} />
        <ul className="mt-8 border-t border-border">{contents().map((item) => <li key={item.href} className="border-b border-border">
          <Link href={item.href} className={cn("group grid grid-cols-[4.5rem_minmax(0,1fr)_auto] items-start gap-x-4 gap-y-1 py-6 sm:grid-cols-[6rem_14rem_minmax(0,1fr)_auto] sm:items-center sm:gap-x-8", focusRing)}>
            <span className="row-span-2 font-display text-5xl leading-none text-brand-accent tabular-nums sm:row-span-1 sm:text-6xl">{item.count}</span>
            <span className="text-lg font-semibold leading-snug transition-colors group-hover:text-brand-accent">{t(item.title)}</span>
            <ArrowRight className="col-start-3 row-start-1 mt-1 size-5 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-brand-accent sm:col-start-4 sm:mt-0" aria-hidden="true" />
            <span className="col-span-2 col-start-2 text-sm leading-6 text-muted-foreground sm:col-span-1 sm:col-start-3 sm:row-start-1">{t(item.text)}</span>
          </Link>
        </li>)}</ul>
      </section>}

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
          <Link href="/desafio" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-brand-accent px-5 text-sm font-bold text-[#14160F] hover:bg-brand-accent/90">{t("Encarar o desafio ")}<ArrowRight className="size-4" aria-hidden="true" /></Link>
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
      <LinkedInCta />
    </div>
  </main>;
}

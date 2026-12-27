import { getT } from "@/lib/i18n/server";
import { message, translateMetadata } from "@/lib/i18n/translate";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Download, Github, Linkedin, Microscope, TestTube2 } from "lucide-react";
import { author, authorNames, coAuthorsJsonLd, projectAbout, projectAuthors, qaLab, qaLabJsonLd, SITE_URL } from "@/content/site";
import { projects } from "@/lib/authority/content";
import { getLibraryStats } from "@/lib/reference-library";
import { container } from "@/components/site/page-kit";
import { cn } from "@/lib/utils";
import { Abertura, TituloSecao } from "@/components/site/abertura";

// Página de confiança do site: quem construiu, como trabalha e onde encontrar
// o trabalho. O QA Lab é feito por João Centrone e Gustavo Alves, e os dois
// aparecem com o mesmo destaque. Os dados de cada um vêm de content/site.ts;
// campo que estiver null (bio, GitHub, CV) simplesmente não aparece.
const baseMetadata: Metadata = {
  title: `Sobre ${authorNames}`,
  description: `${authorNames}, as pessoas por trás do QA Lab. Conheça a trajetória do projeto, a stack e o que construímos.`,
  alternates: { canonical: author.aboutHref },
  openGraph: {
    title: `Sobre ${authorNames}`,
    description: `${authorNames}. A trajetória e a stack por trás do QA Lab.`,
    url: author.aboutHref,
    type: "website",
    locale: "pt_BR",
  },
};

export async function generateMetadata() {
  return translateMetadata(baseMetadata, await getT());
}

const linkClass = "inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-4 text-sm font-semibold transition-colors hover:border-brand-accent hover:text-brand-accent";
const CORES = ["bg-[#F2A93B]", "bg-[#B7C4A1]", "bg-[#EEF0E4]"];

function external(href: string) {
  return /^https?:\/\//.test(href);
}

export default async function AboutPage() {
  const t = await getT();
  const library = getLibraryStats();
  const trajectory = [
    {
      icon: TestTube2,
      title: "Sistemas para praticar",
      text: "Labs de loja, login, espera, acessibilidade e API, cada um com um modo correto e um modo com bug. A prática termina em um relatório em Markdown.",
    },
    {
      icon: BookOpen,
      title: "Conteúdo para consultar",
      text: "Artigos sobre investigação, automação, risco e comunicação, além de guias das ferramentas que aparecem na rotina de QA.",
    },
    {
      icon: Microscope,
      title: "Pesquisa para decidir",
      text: `Uma biblioteca com ${library.total} referências, de livros clássicos e normas a pesquisa recente, com ${library.paths} trilhas de leitura, para consultar evidências antes de decidir.`,
    },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${SITE_URL}${author.aboutHref}`,
    mainEntity: [
      {
        "@type": "Person",
        name: author.name,
        jobTitle: author.title,
        description: author.shortBio,
        image: `${SITE_URL}${author.photo}`,
        sameAs: [author.links.linkedin, author.links.github],
        knowsAbout: author.about.stack,
        worksFor: qaLabJsonLd,
      },
      ...coAuthorsJsonLd.map((person) => ({ ...person, worksFor: qaLabJsonLd })),
    ],
    about: { ...qaLabJsonLd, founder: [{ "@type": "Person", name: author.name }, ...coAuthorsJsonLd] },
  };

  return <main className="pb-16 sm:pb-24">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(translateMetadata(jsonLd, t)).replace(/</g, "\\u003c") }} />

    <Abertura titulo={t("Quem faz o QA Lab")} cartao={<aside aria-labelledby="contato-title">
      <h2 id="contato-title">{t("Vamos conversar")}</h2>
      <p>{t("Para conversar sobre QA, automação ou o QA Lab, fale com a gente no LinkedIn. O código do projeto está no GitHub.")}</p>
      <ul>
        {[{ name: "QA Lab no LinkedIn", href: qaLab.linkedin, Icon: Linkedin }, ...projectAuthors.map((person) => ({ name: person.name, href: person.linkedin, Icon: Linkedin })), { name: "GitHub do projeto", href: author.links.github, Icon: Github }].map(({ name, href, Icon }) => <li key={name}>
          <a href={href} target="_blank" rel="noopener noreferrer"><Icon className="size-5" aria-hidden="true" /><span className="fe-nome">{t(name)}</span><ArrowUpRight className="ml-auto size-5" aria-hidden="true" /></a>
        </li>)}
      </ul>
    </aside>}>
      <span className="pg-fotos" aria-hidden="true">{projectAuthors.map((person) => <Image key={person.name} src={person.photo} alt="" width={160} height={160} unoptimized priority />)}</span>
      <p>{t(projectAbout.intro)}</p>
    </Abertura>

    <div className={container}>
    <section aria-labelledby="pessoas-title">
      <TituloSecao id="pessoas-title" titulo={t("Quem está por trás")} />
      <ul data-testid="project-people" className="grid gap-4 md:grid-cols-2">
        {projectAuthors.map((person) => <li key={person.name}>
          <article className="flex h-full flex-col rounded-sm border-t-8 border-t-[#F2A93B] bg-card p-5 sm:p-6">
            <div className="flex items-center gap-4">
              <Image src={person.photo} alt={message(t, "Foto de {0}", t(person.name))} width={80} height={80} unoptimized className="size-16 rounded-full border-2 border-brand-accent object-cover sm:size-20" />
              <div>
                <h3 className="font-display text-3xl uppercase leading-tight">{t(person.name)}</h3>
                <p className="mt-1 text-sm font-medium text-brand-accent">{t(person.title)}</p>
              </div>
            </div>
            {person.shortBio && <p className="mt-4 text-sm leading-7 text-muted-foreground">{t(person.shortBio)}</p>}
            <nav aria-label={message(t, "Perfis de {0}", t(person.name))} className="mt-auto flex flex-wrap gap-3 pt-5">
              <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}><Linkedin className="size-4" aria-hidden="true" />{t("LinkedIn")}</a>
              {person.github && <a href={person.github} target="_blank" rel="noopener noreferrer" className={linkClass}><Github className="size-4" aria-hidden="true" />{t("GitHub")}</a>}
              {person.name === author.name && author.cv && <a href={author.cv} download className={linkClass}><Download className="size-4" aria-hidden="true" />{t("Baixar currículo")}</a>}
            </nav>
          </article>
        </li>)}
      </ul>
    </section>

    <section aria-labelledby="trajetoria-title">
      <TituloSecao id="trajetoria-title" titulo={t("Do playground à biblioteca")} texto={t(author.about.story)} />
          <ol className="grid gap-4 md:grid-cols-3">
            {trajectory.map((item, index) => <li key={item.title} className={cn("pg-cartaz", CORES[index % CORES.length])}>
              <item.icon className="size-10" aria-hidden="true" />
              <h3>{t(item.title)}</h3>
              <p className="text-sm font-semibold leading-6">{t(item.text)}</p>
            </li>)}
          </ol>
          <p data-testid="project-authors" className="mt-6 text-sm leading-7 text-muted-foreground">
            {t("O QA Lab é um projeto de ")}{projectAuthors.map((person, index) => <span key={person.name}>
              {t(index > 0 && (index === projectAuthors.length - 1 ? " e " : ", "))}
              <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground underline-offset-4 hover:text-brand-accent hover:underline">{t(person.name)}</a>
            </span>)}{t(". Acompanhe o projeto na ")}<a href={qaLab.linkedin} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground underline-offset-4 hover:text-brand-accent hover:underline">{t("página do QA Lab no LinkedIn")}</a>.
          </p>
    </section>

    <section aria-labelledby="stack-title">
      <TituloSecao id="stack-title" titulo={t("Com o que a gente trabalha")} texto={t("Tecnologias com que mantemos o QA Lab Playground, o produto, os testes e o conteúdo deste site.")} />
          <ul aria-label={t("Tecnologias")} className="flex flex-wrap gap-2">
            {author.about.stack.map((item) => <li key={item} className="rounded-sm border-[3px] border-[#7F8C6B] px-4 py-2 font-display text-lg uppercase">{t(item)}</li>)}
          </ul>
        </section>

    {projects.length > 0 && <section aria-labelledby="projetos-title">
      <TituloSecao id="projetos-title" titulo={t("O que a gente construiu")} />
          <ul className="grid gap-4">
            {projects.map((project) => <li key={project.slug}>
              <article className="rounded-sm border-t-8 border-t-[#B7C4A1] bg-card p-5 sm:p-6">
                <h3 className="font-display text-3xl uppercase leading-tight">{t(project.name)}</h3>
                <p className="mt-1 text-sm font-medium text-brand-accent">{t(project.tagline)}</p>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">{t(project.description)}</p>
                {project.stack.length > 0 && <ul aria-label={message(t, "Tecnologias de {0}", t(project.name))} className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((item) => <li key={item} className="rounded border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground">{t(item)}</li>)}
                </ul>}
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                  {project.demo && (external(project.demo)
                    ? <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold hover:text-brand-accent">{t("Abrir demo")}<ArrowUpRight className="size-4" aria-hidden="true" /></a>
                    : <Link href={project.demo} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold hover:text-brand-accent">{t("Ver o site")}<ArrowRight className="size-4" aria-hidden="true" /></Link>)}
                  {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold hover:text-brand-accent"><Github className="size-4" aria-hidden="true" />{t("Código no GitHub")}<ArrowUpRight className="size-4" aria-hidden="true" /></a>}
                </div>
              </article>
            </li>)}
          </ul>
        </section>}

    <section aria-labelledby="explore-title">
      <TituloSecao id="explore-title" titulo={t("Veja o trabalho em prática")} />
      <div className="flex flex-wrap gap-3">
        <Link href="/blog" className={linkClass}><BookOpen className="size-4" aria-hidden="true" />{t("Ler os artigos")}</Link>
        <Link href="/biblioteca" className={linkClass}><Microscope className="size-4" aria-hidden="true" />{t("Explorar a biblioteca")}</Link>
      </div>
    </section>
    </div>
  </main>;
}

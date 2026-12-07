import { getT } from "@/lib/i18n/server";
import { message, translateMetadata } from "@/lib/i18n/translate";
import { MdxArticle, mdxPostMetadata } from "@/components/blog/mdx-article";
import { findMdxPost, loadMdxPosts } from "@/lib/blog/mdx-posts";
import { Byline } from "@/components/authority/byline";
import { ShareOnLinkedIn } from "@/components/authority/share-on-linkedin";
import { author, coAuthors, coAuthorsJsonLd, projectAuthors, qaLabJsonLd } from "@/content/site";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Clock3 } from "lucide-react";
import { notFound } from "next/navigation";
import { formatDate, getPostBySlug, getRelatedPosts, getSeriesPosts, posts, type Block } from "@/lib/blog-posts";
import { CollaborateCta } from "@/components/blog/collaborate-cta";
import { LABS_ENABLED } from "@/lib/product/features";
import { PracticeCta } from "@/components/blog/practice-cta";
import { BlogArticleView, BlogEventCapture } from "@/components/blog/blog-event";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  // Inclui os artigos MDX publicados e os rascunhos para revisão.
  const mdxPosts = loadMdxPosts().map((post) => ({ slug: post.slug }));
  return [...posts.map((post) => ({ slug: post.slug })), ...mdxPosts];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const mdx = findMdxPost(slug);
  if (mdx) { const t = await getT(); return mdxPostMetadata(mdx, mdx.versions[t.locale] ? t.locale : mdx.defaultLang); }
  const post = getPostBySlug(slug);
  if (!post) return translateMetadata({ title: "Artigo não encontrado" }, await getT());
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://qa-lab-playground-web.vercel.app";
  const canonical = new URL(`/blog/${post.slug}`, siteUrl).toString();
  return translateMetadata({
    title: post.titulo,
    description: post.resumo,
    metadataBase: new URL(siteUrl),
    alternates: { canonical },
    authors: [{ name: author.name, url: author.aboutHref }, ...coAuthors.map((person) => ({ name: person.name, url: person.linkedin }))],
    openGraph: {
      title: post.titulo,
      description: post.resumo,
      url: canonical,
      type: "article",
      locale: "pt_BR",
      authors: projectAuthors.map((person) => person.name),
      ...(post.publishedAt ? { publishedTime: post.publishedAt } : {}),
      ...(post.updatedAt ? { modifiedTime: post.updatedAt } : {}),
      tags: post.tags,
    },
  }, await getT());
}

async function BlockView({ block }: { block: Block }) {
  const t = await getT();
  if (block.type === "heading") return <h2>{t(block.content)}</h2>;
  if (block.type === "subheading") return <h3>{t(block.content)}</h3>;
  if (block.type === "paragraph") return <p>{t(block.content)}</p>;
  if (block.type === "list") return <ul>{block.items?.map((item) => <li key={item}>{t(item)}</li>)}</ul>;
  if (block.type === "ordered-list") return <ol>{block.items?.map((item) => <li key={item}>{t(item)}</li>)}</ol>;
  if (block.type === "callout") return <aside className={`qa-blog-callout ${block.variant ?? "info"}`}><p>{t(block.content)}</p></aside>;
  if (block.type === "quote") return <blockquote>{t(block.content)}</blockquote>;
  if (block.type === "code") return <pre><code>{t(block.content)}</code></pre>;
  return <hr />;
}

export default async function BlogPostPage({ params }: Props) {
  const t = await getT();
  const { slug } = await params;
  const mdx = findMdxPost(slug);
  if (mdx) return <MdxArticle post={mdx} lang={mdx.versions[t.locale] ? t.locale : mdx.defaultLang} />;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const seriesPosts = getSeriesPosts(post.slug);
  const index = seriesPosts.findIndex((item) => item.slug === post.slug);
  const previous = index > 0 ? seriesPosts[index - 1] : undefined;
  const next = index >= 0 ? seriesPosts[index + 1] : undefined;
  const seriesSlugs = new Set(seriesPosts.map((item) => item.slug));
  const related = getRelatedPosts(post.slug, 6).filter((item) => !seriesSlugs.has(item.slug)).slice(0, 2);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://qa-lab-playground-web.vercel.app";
  const canonical = new URL(`/blog/${post.slug}`, siteUrl).toString();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.titulo,
    description: post.resumo,
    inLanguage: "pt-BR",
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    author: [{ "@type": "Person", name: author.name, jobTitle: author.title, url: new URL(author.aboutHref, siteUrl).toString(), sameAs: [author.links.linkedin, author.links.github] }, ...coAuthorsJsonLd],
    publisher: qaLabJsonLd,
    ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
    ...(post.updatedAt ? { dateModified: post.updatedAt } : {}),
    ...(post.editorial ? { articleSection: post.editorial.section, isPartOf: { "@type": "CreativeWorkSeries", name: post.editorial.seriesTitle } } : {}),
  };

  return (
    <main className="qa-blog qa-editorial-article" style={post.editorial ? { "--essay-accent": post.editorial.color } as CSSProperties : undefined}>
      <BlogArticleView slug={post.slug} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(translateMetadata(jsonLd, t)).replace(/</g, "\\u003c") }} />
      <article className="mx-auto max-w-6xl px-5 pb-16 pt-8 sm:px-8 lg:pb-24 lg:pt-12">
        <nav className="qa-editorial-breadcrumb" aria-label={t("Navegação estrutural")}>
          <Link href="/blog"><ArrowLeft className="size-4" aria-hidden="true" /> {t(" Blog")}</Link>
          {post.editorial && <><span aria-hidden="true">/</span>{LABS_ENABLED ? <Link href={post.editorial.seriesHref}>{t(post.editorial.seriesTitle)}</Link> : <span>{t(post.editorial.seriesTitle)}</span>}<span aria-current="page">{t("Parte ")}{t(post.editorial.number)}{t(seriesPosts.length === 3 ? " de 3" : "")}</span></>}
        </nav>

        <header className={`qa-editorial-article-hero${post.editorial ? " has-artifact" : ""}`} data-composition={post.editorial?.composition}>
          <div className="qa-editorial-article-title">
            <h1>{t(post.titulo)}</h1>
            <p>{t(post.resumo)}</p>
            <div className="qa-editorial-article-meta">
              {post.publishedAt && <span><Calendar className="size-4" aria-hidden="true" /><time dateTime={post.publishedAt}>{t(formatDate(post.publishedAt, t.locale))}</time></span>}
              <span><Clock3 className="size-4" aria-hidden="true" />{post.tempoLeitura} {t(" min de leitura")}</span>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Byline label={t("Escrito por")} />
              <ShareOnLinkedIn url={`/blog/${post.slug}`} />
            </div>
          </div>
          {post.editorial && <section className="qa-editorial-artifact" data-composition={post.editorial.composition} aria-label={message(t, "Ficha de investigação: {0}", t(post.editorial.artifact.join("; ")))}>
            <div className="qa-editorial-artifact-head"><span>{t("Ficha de investigação")}</span><span>{t(post.editorial.seriesTitle)}</span></div>
            <div className="qa-editorial-artifact-content">
              {post.editorial.artifact.map((step, stepIndex) => <div key={step} className="qa-editorial-artifact-step" style={{ "--step": stepIndex } as CSSProperties}><span>{t(String(stepIndex + 1).padStart(2, "0"))}</span><p>{t(step)}</p></div>)}
            </div>
            <div className="qa-editorial-artifact-foot">{t("Parte ")}{t(post.editorial.number)} · {t(post.editorial.section)}</div>
          </section>}
        </header>

        <div className="qa-editorial-reading-layout">
          <div className="qa-editorial-reading-main">
            <div className="qa-article-body">{post.blocos.map((block, blockIndex) => <BlockView key={`${block.type}-${blockIndex}`} block={block} />)}</div>
            {post.editorial?.source && <p className="qa-editorial-source">{t("Para aprofundar na ferramenta: ")}<a href={post.editorial.source.href} target="_blank" rel="noopener noreferrer">{t(post.editorial.source.label)}</a>.</p>}
            {LABS_ENABLED && (post.editorial ? (
              <aside className="qa-editorial-practice" aria-labelledby="article-practice-title">
                <span className="qa-editorial-eyebrow">{t("Continue na prática")}</span>
                <h2 id="article-practice-title">{t("Leve esta pergunta para a trilha.")}</h2>
                <p>{t("Os exercícios da trilha de ")}{t(post.editorial.seriesTitle)} {t(" ajudam você a aplicar o que acabou de ler e registrar sua própria evidência.")}</p>
                <BlogEventCapture event="practice_cta_click" slug={post.slug}><Link href={`${post.editorial.seriesHref}?fromBlog=${post.slug}`}>{t("Abrir trilha de ")}{t(post.editorial.seriesTitle)} <ArrowRight className="size-4" aria-hidden="true" /></Link></BlogEventCapture>
              </aside>
            ) : <PracticeCta postSlug={post.slug} />)}
          </div>
        </div>

        {(previous || next || related.length > 0) && <nav className="qa-editorial-aside" aria-label={t("Continue a leitura")}>
          <h2 className="qa-editorial-aside-title">{t("Continue a leitura")}</h2>
          {previous && <Link href={`/blog/${previous.slug}`}><span><small>{t("Artigo anterior · Parte ")}{t(previous.editorial?.number)}</small><strong>{t(previous.titulo)}</strong></span><ArrowLeft className="size-4" aria-hidden="true" /></Link>}
          {next && <BlogEventCapture event="series_navigation" slug={post.slug}><Link href={`/blog/${next.slug}`}><span><small>{t("Próximo artigo · Parte ")}{t(next.editorial?.number)}</small><strong>{t(next.titulo)}</strong></span><ArrowRight className="size-4" aria-hidden="true" /></Link></BlogEventCapture>}
          {related.map((item) => <Link key={item.slug} href={`/blog/${item.slug}`}><span><small>{t("Artigo relacionado")}</small><strong>{t(item.titulo)}</strong></span><ArrowRight className="size-4" aria-hidden="true" /></Link>)}
        </nav>}
        <div className="mt-16"><CollaborateCta /></div>
      </article>
    </main>
  );
}

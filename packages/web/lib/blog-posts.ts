// ==============================
// Types
// ==============================

export type BlockType =
  | "paragraph"
  | "heading"
  | "subheading"
  | "list"
  | "ordered-list"
  | "callout"
  | "code"
  | "quote"
  | "divider";

export interface Block {
  type: BlockType;
  content?: string;
  items?: string[];
  language?: string;
  variant?: "info" | "warning" | "tip" | "danger";
}

export interface BlogPost {
  slug: string;
  titulo: string;
  resumo: string;
  autor: string;
  /** Only set when publication history has been verified. */
  publishedAt?: string;
  /** Last substantive editorial update; omit when it is unknown. */
  updatedAt?: string;
  tags: string[];
  tempoLeitura: number;
  destaque?: boolean;
  /** Lançamento enxuto: só posts com publicado=true aparecem no /blog. */
  publicado?: boolean;
  editorial?: {
    seriesId: string;
    seriesTitle: string;
    seriesHref: string;
    section: string;
    color: string;
    number: number;
    composition: "field" | "sequence" | "decision";
    artifact: [string, string, string];
    source?: { label: string; href: string };
  };
  blocos: Block[];
  /** Post escrito em MDX (content/blog/<slug>/<lang>.mdx); `blocos` fica vazio. */
  mdx?: { defaultLang: "pt" | "en"; langs: Array<"pt" | "en">; draft: boolean };
}

// O blog atual usa apenas artigos em content/blog (MDX).
export const posts: BlogPost[] = [];

const postsBySlug = new Map(posts.map((post) => [post.slug, post]));

export function getPostBySlug(slug: string): BlogPost | undefined {
  return postsBySlug.get(slug);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const post = getPostBySlug(slug);
  if (!post) return [];

  const candidates = posts.filter((candidate) => candidate.slug !== slug);
  const score = (candidate: BlogPost) => {
    if (post.editorial?.seriesId && candidate.editorial?.seriesId === post.editorial.seriesId) return 3;
    if (post.editorial?.section && candidate.editorial?.section === post.editorial.section) return 2;
    if (candidate.tags.some((tag) => post.tags.includes(tag))) return 1;
    return 0;
  };

  return candidates
    .map((candidate) => ({ candidate, relevance: score(candidate) }))
    .filter(({ relevance }) => relevance > 0)
    .sort((a, b) => b.relevance - a.relevance || a.candidate.titulo.localeCompare(b.candidate.titulo, "pt-BR"))
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}

export function getSeriesPosts(slug: string): BlogPost[] {
  const post = getPostBySlug(slug);
  if (!post?.editorial) return [];
  return posts
    .filter((candidate) => candidate.editorial?.seriesId === post.editorial?.seriesId)
    .sort((a, b) => (a.editorial?.number ?? 0) - (b.editorial?.number ?? 0));
}

export { formatDate } from "./format-date";

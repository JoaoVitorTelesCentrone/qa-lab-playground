import { describe, expect, test } from "bun:test";
import { latestPost } from "@/lib/authority/content";
import { getPostBySlug } from "@/lib/blog-posts";
import { PUBLIC_BLOG_SLUGS } from "@/lib/product/features";
import { allPosts } from "./all-posts";

describe("blog atual", () => {
  test("publica apenas o artigo enviado, assinado por João Centrone", () => {
    expect(allPosts).toHaveLength(1);
    expect(allPosts[0]).toMatchObject({ slug: "the-three-faces-of-qa-2027", autor: "João Centrone", publicado: true, publishedAt: "2026-12-07" });
    expect(PUBLIC_BLOG_SLUGS).toEqual([allPosts[0].slug]);
    expect(latestPost()?.slug).toBe(allPosts[0].slug);
  });

  test("artigos antigos não estão disponíveis", () => {
    expect(getPostBySlug("qa-antes-de-executar-testes")).toBeUndefined();
    expect(getPostBySlug("gargalo-do-teste-qa-de-bombeiro-a-parceiro-estrategico")).toBeUndefined();
  });
});

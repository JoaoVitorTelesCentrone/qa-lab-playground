"use client";
import { useT } from "@/components/i18n/language-provider";


import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FolderOpen, LogOut, Menu, Search, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { AccountNav, signOutAndGoHome, useAccount } from "@/components/auth/account-nav";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { ACCOUNTS_ENABLED, LABS_ENABLED, MENTORSHIP_ENABLED } from "@/lib/product/features";
import { temMolduraPropria } from "@/lib/blog/qa-lab";

type NavLink = { href: string; label: string; hint?: string; match: (path: string) => boolean };

const under = (...prefixes: string[]) => (path: string) => prefixes.some((p) => path === p || path.startsWith(`${p}/`));

// Menu do site de autoridade (docs/PLANO_AUTORIDADE_2026-11.md): o que prova o
// trabalho do autor. Ferramentas (guias com vídeos) e Biblioteca
// voltaram ao menu no lançamento público; Caminho segue só como rota.
const NAV: NavLink[] = [
  ...(LABS_ENABLED ? [
    { href: "/labs", label: "Labs", match: under("/labs") },
    { href: "/desafio", label: "Desafio da semana", match: under("/desafio") },
  ] : []),
  { href: "/blog", label: "Blog", hint: "Artigos sobre testes e investigação", match: under("/blog") },
  { href: "/ferramentas", label: "Ferramentas", hint: "Guias de estudo das ferramentas de QA", match: under("/ferramentas") },
  { href: "/biblioteca", label: "Biblioteca", hint: "Livros, normas e pesquisa, com citações", match: under("/biblioteca") },
  { href: "/explorar", label: "Explorar", hint: "Busque em todo o acervo e siga percursos", match: under("/explorar") },
  { href: "/sobre", label: "Sobre", hint: "Quem faz o QA Lab", match: under("/sobre") },
];
const MENTORSHIP: NavLink = { href: "/mentoria", label: "Mentoria", match: under("/mentoria") };
const items = () => MENTORSHIP_ENABLED ? [...NAV, MENTORSHIP] : NAV;

// Item ativo: sublinhado na linha de base do header (DESIGN.md), não pílula.
const topItem = (active: boolean) => cn(
  "relative inline-flex h-11 items-center gap-1 px-3 font-display text-lg uppercase transition-colors",
  "after:absolute after:inset-x-3 after:-bottom-[11px] after:h-0.5 after:bg-[#F2A93B] after:transition-opacity",
  active ? "text-[#F2A93B] after:opacity-100" : "text-foreground after:opacity-0 hover:text-primary",
);

function MobileLink({ item, pathname, onNavigate }: { item: NavLink; pathname: string; onNavigate: () => void }) {
  const t = useT();
  const current = item.match(pathname);
  return <Link href={item.href} onClick={onNavigate} aria-current={current ? "page" : undefined}
    className={cn("flex min-h-14 flex-col justify-center rounded-sm px-3 py-2 transition-colors hover:bg-accent", current ? "bg-accent" : "")}>
    <span className={cn("flex items-center justify-between text-base font-semibold", current ? "text-primary" : "text-foreground")}>
      {t(item.label)}
      {current && <span className="text-xs font-normal text-muted-foreground">{t("Você está aqui")}</span>}
    </span>
    {item.hint && <span className="mt-0.5 text-sm text-muted-foreground">{t(item.hint)}</span>}
  </Link>;
}

/** Busca no acervo inteiro: leva para /explorar?q=. Funciona sem JavaScript. */
function SiteSearch({ id, className, onSubmit }: { id: string; className?: string; onSubmit?: () => void }) {
  const t = useT();
  return <form action="/explorar" method="get" role="search" aria-label={t("Busca do site")} onSubmit={onSubmit} className={cn("relative", className)}>
    <label htmlFor={id} className="sr-only">{t("Buscar no site")}</label>
    <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
    <input id={id} name="q" type="search" placeholder={t("Buscar artigos, guias, referências")} maxLength={120} autoComplete="off"
      className="h-10 w-full rounded-md border border-border bg-card pl-9 pr-3 text-sm text-foreground transition-colors placeholder:text-muted-foreground hover:border-muted-foreground/60 focus-visible:border-brand-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" />
  </form>;
}

export function SiteHeader() {
  const t = useT();
  const pathname = usePathname() ?? "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const account = useAccount(ACCOUNTS_ENABLED && isSupabaseConfigured());
  const close = () => setMenuOpen(false);
  if (temMolduraPropria(pathname)) return null;

  return (
    <header className="qa-site-header sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <div className="flex min-w-0 items-center gap-6">
          <Link href="/" className="flex h-11 shrink-0 items-center gap-2.5" aria-label={t("QA Lab, início")}>
            <svg width="26" height="30" viewBox="0 0 26 30" aria-hidden="true"><path d="M8 0h10v3h-2v8l9 15a2.6 2.6 0 0 1-2.3 4H3.3A2.6 2.6 0 0 1 1 26l9-15V3H8z" fill="var(--field-green)" /></svg>
            <span className="font-display text-3xl leading-none">{t("QA Lab")}</span>
          </Link>

          <nav className="hidden items-center lg:flex" aria-label={t("Navegação principal")}>
            {items().map((item) => <Link key={item.href} href={item.href} aria-current={item.match(pathname) ? "page" : undefined} className={topItem(item.match(pathname))}>{t(item.label)}</Link>)}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          {!pathname.startsWith("/explorar") && <>
            <SiteSearch id="site-search" className="hidden w-56 2xl:block" />
            <Link href="/explorar" aria-label={t("Buscar no site")} className="hidden size-11 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground lg:flex 2xl:hidden"><Search className="size-5" aria-hidden="true" /></Link>
          </>}
          {ACCOUNTS_ENABLED && <div className="hidden sm:block"><AccountNav account={account} /></div>}
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button type="button" variant="ghost" size="icon" className="size-11 lg:hidden" aria-label={t("Abrir menu")}><Menu className="size-5" /></Button>
            </SheetTrigger>
            <SheetContent side="right" className="qa-site-header-menu flex w-[min(320px,88vw)] flex-col gap-6 overflow-y-auto p-5">
              <SheetTitle className="flex items-center gap-2.5">
                <svg width="26" height="30" viewBox="0 0 26 30" aria-hidden="true"><path d="M8 0h10v3h-2v8l9 15a2.6 2.6 0 0 1-2.3 4H3.3A2.6 2.6 0 0 1 1 26l9-15V3H8z" fill="var(--field-green)" /></svg>
                <span className="font-display text-3xl leading-none">{t("QA Lab")}</span>
              </SheetTitle>
              <SheetDescription className="sr-only">{t("Páginas do QA Lab.")}</SheetDescription>

              <nav aria-label={t("Navegação principal")} className="grid gap-1">
                {items().map((item) => <MobileLink key={item.href} item={item} pathname={pathname} onNavigate={close} />)}
              </nav>
              <SiteSearch id="site-search-mobile" onSubmit={close} />

              {ACCOUNTS_ENABLED && <div className="mt-auto grid gap-2 border-t border-border pt-5">
                {account.authenticated ? <>
                  <p className="truncate px-1 pt-2 text-xs text-muted-foreground">{t(account.displayName || "Minha conta")}</p>
                  <Link href="/perfil" onClick={close} className="flex min-h-11 items-center gap-3 rounded-sm px-3 text-sm hover:bg-accent"><UserRound className="size-4 text-muted-foreground" aria-hidden="true" />{t("Meu perfil")}</Link>
                  <Link href="/perfil/portfolio" onClick={close} className="flex min-h-11 items-center gap-3 rounded-sm px-3 text-sm hover:bg-accent"><FolderOpen className="size-4 text-muted-foreground" aria-hidden="true" />{t("Portfólio")}</Link>
                  <button type="button" onClick={() => void signOutAndGoHome()} className="flex min-h-11 items-center gap-3 rounded-sm px-3 text-left text-sm hover:bg-accent"><LogOut className="size-4 text-muted-foreground" aria-hidden="true" />{t("Sair")}</button>
                </> : <Button asChild variant="outline" className="h-11 w-full"><Link href="/login" onClick={close}>{t("Entrar na minha conta")}</Link></Button>}
              </div>}
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

import Link from "next/link";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { rotas } from "@/lib/blog/qa-lab";

const LINKS = [
  { texto: "Artigos", href: rotas.artigos },
];

export function Cabecalho({ atual }: { atual?: string }) {
  return (
    <header className="miolo cabecalho">
      <Link href={rotas.home} className="marca">
        <svg width="30" height="34" viewBox="0 0 26 30" aria-hidden="true"><path d="M8 0h10v3h-2v8l9 15a2.6 2.6 0 0 1-2.3 4H3.3A2.6 2.6 0 0 1 1 26l9-15V3H8z" fill="var(--salvia)" /></svg>
        <span>QA Lab</span>
      </Link>
      <div className="cabecalho-acoes">
      <nav aria-label="Principal" className="menu">
        {LINKS.map((link) => <Link key={link.href} href={link.href} aria-current={link.href === atual ? "page" : undefined}>{link.texto}</Link>)}
      </nav>
      <LanguageSwitcher />
      </div>
    </header>
  );
}

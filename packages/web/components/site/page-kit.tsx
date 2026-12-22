import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Peças comuns às páginas públicas (Home, Blog, Ferramentas, Biblioteca,
// Explorar, Sobre). Regra do sistema: Anton só no título principal de uma
// página de entrada; títulos de seção e títulos longos usam a sans do site.

/** Largura e respiro lateral de todas as páginas públicas. */
export const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

export const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** Título de página em Anton. */
export const displayTitle = "font-display text-balance uppercase leading-[0.92] text-[clamp(2.6rem,7.5vw,5.25rem)]";

export function PageHero({ title, lead, children, aside, className }: {
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
}) {
  return <header className={cn("qa-bloco qa-bloco-sangra pb-10 pt-12 sm:pb-14 sm:pt-16", className)}>
    <div className={cn(aside && "grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(18rem,1fr)] lg:items-end")}>
      <div className="min-w-0">
        <h1 className={cn(displayTitle, "max-w-4xl")}>{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-muted-foreground">{lead}</p>}
        {children}
      </div>
      {aside}
    </div>
  </header>;
}

export function SectionHeading({ id, title, description, href, linkLabel, className }: {
  id: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  href?: string;
  linkLabel?: string;
  className?: string;
}) {
  return <div className={cn("flex flex-wrap items-end justify-between gap-x-6 gap-y-3", className)}>
    <div className="min-w-0 max-w-2xl">
      <h2 id={id} className="text-balance text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-3xl">{title}</h2>
      {description && <p className="mt-2 text-pretty text-base leading-7 text-muted-foreground">{description}</p>}
    </div>
    {href && linkLabel && <ArrowLink href={href}>{linkLabel}</ArrowLink>}
  </div>;
}

export function ArrowLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return <Link href={href} className={cn("group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-accent underline-offset-4 hover:underline", focusRing, className)}>
    {children}<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
  </Link>;
}

/** Botões do site: primário cheio e secundário com contorno. */
export const buttonPrimary = cn("inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-base font-bold text-primary-foreground transition-colors hover:bg-primary/90", focusRing);
export const buttonSecondary = cn("inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-brand-accent/50 px-6 text-base font-bold text-brand-accent transition-colors hover:bg-brand-accent/10", focusRing);

import { ArrowUpRight, Linkedin } from "lucide-react";
import { qaLab } from "@/content/site";

export function LinkedInCta() {
  return <section aria-labelledby="linkedin-cta-title" className="border border-brand-accent/40 bg-card p-6 sm:p-8">
    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent"><Linkedin aria-hidden="true" className="size-4" /> Comunidade QA Lab</p>
        <h2 id="linkedin-cta-title" className="font-display mt-3 text-3xl uppercase leading-none sm:text-4xl">Continue a conversa no LinkedIn</h2>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">Acompanhe a página do QA Lab para encontrar novos conteúdos, projetos e discussões sobre qualidade de software.</p>
      </div>
      <a href={qaLab.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 bg-brand-accent px-5 text-sm font-bold text-[#101715] hover:bg-brand-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Seguir QA Lab no LinkedIn <ArrowUpRight aria-hidden="true" className="size-4" /><span className="sr-only">(abre em nova aba)</span></a>
    </div>
  </section>;
}

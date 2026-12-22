import { getT } from "@/lib/i18n/server";
import { ArrowUpRight, Linkedin } from "lucide-react";
import { qaLab } from "@/content/site";

export async function LinkedInCta() {
  const t = await getT();
  return <section aria-labelledby="linkedin-cta-title" className="rounded-xl border border-border bg-card p-6 sm:p-10">
    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
      <div className="flex max-w-2xl gap-4">
        <span className="hidden size-11 shrink-0 items-center justify-center rounded-md bg-brand-accent/10 text-brand-accent sm:flex" aria-hidden="true"><Linkedin className="size-5" /></span>
        <div>
          <h2 id="linkedin-cta-title" className="text-balance text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-3xl">{t("Continue a conversa no LinkedIn")}</h2>
          <p className="mt-2 text-pretty leading-7 text-muted-foreground">{t("Acompanhe a página do QA Lab para receber novos conteúdos, projetos e discussões sobre qualidade de software.")}</p>
        </div>
      </div>
      <a href={qaLab.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-brand-accent px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-brand-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{t("Seguir QA Lab no LinkedIn ")}<ArrowUpRight aria-hidden="true" className="size-4" /><span className="sr-only">{t("(abre em nova aba)")}</span></a>
    </div>
  </section>;
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonPrimary } from "@/components/site/page-kit";
import { getT } from "@/lib/i18n/server";

/** Convite para a mentoria, no fim das páginas de conteúdo. */
export async function MentoriaCta() {
  const t = await getT();
  return <section aria-labelledby="mentoria-cta-title" className="flex flex-col gap-6 rounded-xl border border-border bg-card p-6 sm:p-10 md:flex-row md:items-center md:justify-between md:gap-10">
    <div className="max-w-2xl">
      <h2 id="mentoria-cta-title" className="text-balance text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-3xl">{t("E quando o difícil não é a ferramenta?")}</h2>
      <p className="mt-2 text-pretty leading-7 text-muted-foreground">{t("Estamos preparando uma mentoria sobre a parte pessoal de QA: comunicação, conflito, decisão e carreira. Entre na lista e saiba primeiro.")}</p>
    </div>
    <Link href="/mentoria" className={`${buttonPrimary} shrink-0`}>{t("Conhecer a mentoria")}<ArrowRight className="size-4" aria-hidden="true" /></Link>
  </section>;
}

import Link from "next/link";
import { focusRing } from "@/components/site/page-kit";
import { getT } from "@/lib/i18n/server";
import { cn } from "@/lib/utils";

/** Convite para o desafio semanal, na home e no fim dos artigos. */
export async function DesafioCta() {
  const t = await getT();
  return <section aria-labelledby="desafio-cta-title" className="flex flex-col gap-6 rounded-sm bg-[#F2A93B] p-6 text-[#14160F] sm:p-10 md:flex-row md:items-center md:justify-between md:gap-10">
    <div className="max-w-2xl">
      <h2 id="desafio-cta-title" className="font-display text-balance text-4xl uppercase leading-[1.05] sm:text-5xl">{t("Um desafio de QA por semana")}</h2>
      <p className="mt-3 text-pretty font-semibold leading-7">{t("O primeiro é uma loja com 3 bugs. Você acha, escreve o report e depois compara com a nossa solução.")}</p>
    </div>
    <Link href="/desafio-da-semana" className={cn("font-display inline-flex min-h-14 shrink-0 items-center justify-center rounded-sm bg-[#14160F] px-7 text-2xl uppercase text-[#EEF0E4] hover:bg-[#1E2118]", focusRing)}>{t("Quero o desafio")}</Link>
  </section>;
}

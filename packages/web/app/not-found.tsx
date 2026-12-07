import { getT } from "@/lib/i18n/server";
import Link from "next/link";
import { BookOpen, Library, Construction } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function NotFound() {
  const t = await getT();
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-8 animate-fade-in">

        {/* Icon */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="flex items-center justify-center size-24 rounded-3xl bg-mint/10 border border-mint/20">
              <Construction className="size-12 text-mint/60" />
            </div>
            <span className="absolute -top-2 -right-2 flex size-8 items-center justify-center rounded-full bg-coral text-xs font-bold text-white">
              404
            </span>
          </div>
        </div>

        {/* Text */}
        <div className="space-y-3">
          <h1 className="font-[family-name:var(--font-display)] text-5xl tracking-wider text-mint italic">
            {t("Em breve.")}</h1>
          <p className="text-off-white/60 leading-relaxed">
            {t("Esta página não está disponível nesta fase. Continue pelo")}{t(" ")}
            <Link href="/blog" className="text-mint hover:underline font-semibold">
              {t("conteúdo publicado")}</Link>.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild variant="outline" className="gap-2">
            <Link href="/blog">
              <BookOpen className="size-4" />
              {t("Abrir o Blog")}</Link>
          </Button>
          <Button asChild className="gap-2">
            <Link href="/biblioteca">
              <Library className="size-4" />
              {t("Abrir a Biblioteca")}</Link>
          </Button>
        </div>

        {/* Watermark */}
        <p className="text-[10px] uppercase tracking-[0.2em] text-mint/20">
          {t("QA Lab Playground")}</p>
      </div>
    </div>
  );
}

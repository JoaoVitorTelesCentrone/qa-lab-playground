import Image from "next/image";
import Link from "next/link";
import { author, authorNames, projectAuthors } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * "Feito por João Centrone e Gustavo Alves": aparece em todo Lab e todo post. Sem estado e sem
 * APIs de servidor, então funciona em componentes de servidor e de cliente.
 */
export function Byline({ className, label = "Feito por" }: { className?: string; label?: string }) {
  return <Link href={author.aboutHref} data-testid="author-byline" className={cn("group inline-flex min-h-11 items-center gap-3 rounded-full pr-3 text-sm transition-colors", className)}>
    <span className="flex shrink-0 -space-x-3">
      {projectAuthors.map((person) => <Image key={person.name} src={person.photo} alt="" width={36} height={36} unoptimized className="size-9 rounded-full border border-brand-accent/50 bg-background object-cover" />)}
    </span>
    <span className="leading-tight">
      <span className="block text-muted-foreground">{label} <span className="font-semibold text-foreground group-hover:text-brand-accent">{authorNames}</span></span>
      <span className="block text-xs text-muted-foreground">{author.title}</span>
    </span>
  </Link>;
}

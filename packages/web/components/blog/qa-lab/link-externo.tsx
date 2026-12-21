import type { ReactNode } from "react";

/** Link para fora, em nova aba. */
export function LinkExterno({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}<span className="so-leitor"> (abre em nova aba)</span></a>;
}

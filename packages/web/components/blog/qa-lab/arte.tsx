import Image from "next/image";

type ArteProps = { nome: string; className?: string; urgente?: boolean };

/** Ilustração decorativa de public/icones. O tamanho vem do CSS. */
export function Icone({ nome, className, urgente }: ArteProps) {
  return <Image src={`/icones/${nome}.svg`} alt="" width={96} height={96} className={className} loading={urgente ? "eager" : "lazy"} />;
}

/** Pontilhado que sobe do pé do bloco. */
export function Pontilhado({ className }: { className?: string }) {
  return <Image src="/texturas/pontilhado-escuro.svg" alt="" width={600} height={300} className={["pontilhado", className].filter(Boolean).join(" ")} loading="eager" />;
}

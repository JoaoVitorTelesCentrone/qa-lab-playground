import type { ElementType } from "react";

/** Largura de cada letra da fonte Anton, em em. Permite calcular o tamanho sem medir no navegador. */
const LARGURA: Record<string, number> = {"A": 0.485, "B": 0.479, "C": 0.474, "D": 0.493, "E": 0.412, "F": 0.399, "G": 0.485, "H": 0.499, "I": 0.227, "J": 0.466, "K": 0.472, "L": 0.397, "M": 0.746, "N": 0.498, "O": 0.486, "P": 0.472, "Q": 0.494, "R": 0.477, "S": 0.461, "T": 0.396, "U": 0.474, "V": 0.469, "W": 0.712, "X": 0.484, "Y": 0.446, "Z": 0.41, "Ã": 0.485, "Â": 0.485, "Á": 0.485, "À": 0.485, "Ê": 0.412, "É": 0.412, "Í": 0.227, "Ó": 0.486, "Ô": 0.486, "Õ": 0.486, "Ú": 0.474, "Ü": 0.474, "Ç": 0.474, "0": 0.494, "1": 0.331, "2": 0.494, "3": 0.494, "4": 0.494, "5": 0.494, "6": 0.494, "7": 0.494, "8": 0.494, "9": 0.494, " ": 0.234, ".": 0.229, ",": 0.236, ":": 0.242, ";": 0.245, "!": 0.229, "?": 0.492, "“": 0.464, "”": 0.463, "\"": 0.429, "'": 0.214, "(": 0.291, ")": 0.291, "-": 0.311, "+": 0.355, "=": 0.311, "<": 0.321, ">": 0.321, "/": 0.405, "%": 1.057, "&": 0.52, "$": 0.462, "#": 0.546};
const ACENTO = /[ÃÂÁÀÊÉÍÓÔÕÚÜ]/;

type GritoProps = {
  /** Uma linha por item. Cada uma cresce até encher a largura do container. */
  linhas: string[];
  as?: ElementType;
  className?: string;
};

export function Grito({ linhas, as: Tag = "h2", className }: GritoProps) {
  return (
    <Tag className={["grito", className].filter(Boolean).join(" ")}>
      {linhas.map((linha, i) => {
        const texto = linha.toUpperCase();
        const largura = [...texto].reduce((soma, letra) => soma + (LARGURA[letra] ?? 0.45), 0) - 0.04;
        const acento = ACENTO.test(texto);
        const anterior = i > 0 ? linhas[i - 1].toUpperCase() : "";
        const margem = i === 0 ? 0 : (acento ? 0.2 : 0) + (/[Ç,]/.test(anterior) ? 0.16 : 0);
        return (
          <span
            key={i}
            style={{
              fontSize: `calc(100cqw * ${(1 / Math.max(0.5, largura)).toFixed(4)})`,
              marginTop: margem ? `${margem.toFixed(2)}em` : undefined,
              paddingTop: i === 0 && acento ? ".16em" : undefined,
            }}
          >
            {linha}
            {i < linhas.length - 1 ? " " : ""}
          </span>
        );
      })}
    </Tag>
  );
}

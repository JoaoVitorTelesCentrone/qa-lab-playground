/**
 * Rotas do blog novo. O `/` do projeto é a home da plataforma, então o blog
 * mora em /blog.
 */
export const rotas = {
  home: "/blog",
  artigos: "/blog/artigos",
  artigo: (slug: string) => `/blog/${slug}`,
} as const;

/** Páginas que trazem cabeçalho e rodapé próprios, no lugar dos da plataforma. */
const PAGINAS_COM_MOLDURA_PROPRIA: readonly string[] = [rotas.home];

export function temMolduraPropria(pathname: string) {
  return PAGINAS_COM_MOLDURA_PROPRIA.includes(pathname);
}

export type DestaqueBlog = {
  slug: string;
  /** As linhas do grito. */
  linhas: string[];
  tema: string;
  minutos: number;
  icone: string;
  /** Rascunho aparece no cartaz, mas não leva a lugar nenhum. */
  rascunho?: boolean;
};

// TODO(etapa 3): ler dos arquivos MDX quando os artigos existirem.
export const destaques: DestaqueBlog[] = [
  { slug: "18-anos-entra-ou-nao-entra", linhas: ["18 anos", "entra ou", "não entra?"], tema: "Fundamentos", minutos: 6, icone: "besouro-escuro", rascunho: true },
  { slug: "the-three-faces-of-qa-2027", linhas: ["As três", "faces de QA"], tema: "IA em QA", minutos: 12, icone: "microscopio" },
  { slug: "sobrou-um-dia-para-testar", linhas: ["Sobrou um", "dia para", "testar"], tema: "Ágil", minutos: 5, icone: "ampulheta", rascunho: true },
];

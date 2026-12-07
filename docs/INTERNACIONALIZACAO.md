# Português e inglês no site público

O site editorial oferece português e inglês. O seletor fica no cabeçalho, inclusive no celular. A escolha é salva no cookie funcional `qa-lab-locale` por até um ano. Sem escolha salva, o servidor considera `Accept-Language` e usa português quando nenhum idioma compatível é encontrado.

## Escopo

A implementação cobre home, blog, artigo completo nos dois idiomas, ferramentas e seus 45 guias, biblioteca e suas referências e trilhas, explorar, comparador, percursos, cadernos, análise de projetos, sobre, privacidade e página 404. As telas antigas de prática, loja de treino, contas e mentoria mantêm seus próprios conteúdos e não fazem parte desta tradução editorial.

Títulos originais de obras, autoria bibliográfica, nomes de produtos, código, identificadores e URLs são preservados. Os vídeos e sites externos continuam nos idiomas indicados por suas fontes. As notas escritas pelo usuário são preservadas, inclusive ao trocar o idioma e exportar Markdown.

## Implementação

- `packages/web/lib/i18n/shared.ts`: idiomas aceitos, identificação de preferência e cookie.
- `packages/web/lib/i18n/server.ts`: leitura da preferência por requisição com cache de React restrito à requisição.
- `packages/web/lib/i18n/translate.ts`: tradução de textos, mensagens parametrizadas e metadados.
- `packages/web/content/i18n/en.json`: dicionário de textos portugueses e traduções inglesas.
- `packages/web/components/i18n/`: contexto para componentes de cliente e seletor acessível.
- `packages/web/content/blog/the-three-faces-of-qa-2027/`: versões completas do artigo em `pt.mdx` e `en.mdx`.

A troca recarrega a URL atual para sincronizar o conteúdo do servidor, os metadados, o atributo `lang` do documento e a interface do cliente. Filtros, parâmetros e fragmentos da URL são mantidos. As URLs explícitas de idioma do artigo voltam à rota principal ao usar o seletor global.

## Manutenção

Em componentes de servidor, obtenha `const t = await getT()`. Em componentes de cliente, use `const t = useT()`. Cadastre os textos novos no dicionário. Para mensagens variáveis, use `message(t, "Foto de {0}", nome)`, mantendo o valor fornecido pelo usuário fora da tradução.

Os metadados de artigos e seus tempos de leitura devem vir de `getLocalizedPosts(locale)`. As buscas preservam os identificadores dos filtros e reconhecem conteúdo traduzido.

## Verificação

Os testes de `lib/i18n/i18n.test.ts` cobrem preferência, isolamento entre idiomas, mensagens, metadados, busca, datas e exportação. Os testes de `tests/e2e/i18n.e2e.ts` verificam renderização em inglês no servidor, persistência da escolha, menu móvel, tradução do artigo e conservação das notas.

Execute os comandos a partir de `packages/web`:

```powershell
bun test ./lib/i18n ./lib/blog ./lib/reference-library.test.ts ./lib/tool-guides.test.ts ./lib/study-paths.test.ts ./lib/explore.test.ts ./lib/format-date.test.ts
bunx tsc --noEmit
bun run build
```

Para os testes de navegador, configure `PLAYWRIGHT_BASE_URL` com o servidor em execução e rode `bunx playwright test tests/e2e/i18n.e2e.ts tests/e2e/blog-mdx.e2e.ts tests/e2e/blog-series.e2e.ts tests/e2e/blog-dates.e2e.ts`.

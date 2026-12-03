# QA Lab

Plataforma de prática de QA com aplicações que simulam produtos reais, Labs guiados, entrega de evidências e acompanhamento de evolução. O conteúdo está em português e é desenvolvido neste monorepo Next.js + Bun.

## Estado do lançamento

O lançamento público apresenta artigos e projetos do QA Lab. Labs, desafios e ambientes de prática estão fora da versão pública.

O estado do produto, decisões e pendências estão em [`docs/PRODUCTIZATION_PLAN.md`](docs/PRODUCTIZATION_PLAN.md), [`docs/QA_LAB_DECISIONS.md`](docs/QA_LAB_DECISIONS.md) e [`docs/QA_LAB_PRODUCT_PLAN.md`](docs/QA_LAB_PRODUCT_PLAN.md).

No lançamento público, login, cadastro, perfil, mentoria e Labs ficam desativados por padrão. `FEATURE_ACCOUNTS=true` e `FEATURE_LABS=true` reativam esses recursos em um novo build.

## Rodar localmente

Requisitos: Bun 1.x ou Node.js 20+.

```bash
bun install
bun run dev:web
```

Acesse `http://localhost:3000` (ou a porta exibida pelo script de desenvolvimento).

## Rotas principais

- `/explorar` — busca unificada de artigos, referências, guias de ferramentas e projetos; filtra por tipo e propõe perguntas de análise.
- `/explorar/analisar?item=...` — caderno de análise por material, salvo no navegador e exportável em Markdown.
- `/explorar/percursos/:slug` — percursos por tema com leituras, atividades e progresso salvo no navegador.
- `/explorar/comparar` — quadro para comparar até três guias de ferramentas por uso, foco, documentação e prática disponível.
- `/explorar/caderno` — índice das análises salvas e do avanço nos percursos neste navegador.
- `/explorar/projetos/analisar` — fichas de avaliação de projetos com riscos, estratégia de teste e evidências; salvas no navegador e exportáveis em Markdown.
- `/` — página inicial e jornada do aluno.
- `/labs` — catálogo de Labs liberados.
- `/labs/:number` — briefing, ambiente de prática e entrega de evidência; Labs agendados vão para a lista de interesse.
- `/trilhas` — percursos de aprendizagem.
- `/playground/*` e `/shop/*` — microdesafios e QA Lab Shop.
- `/conteudo/broto` — caso fictício para praticar no Broto Space; `/agendamentos` e `/crm` — ambientes de prática locais.
- `/api-playground` e `/api/docs` — exploração e documentação da API de treino.
- `/lab/*` — workspace, CI/CD, People Lab, design de testes, triagem e logs.
- `/lab/ferramentas` — dez bancadas interativas com Labs numerados conforme a cobertura de cada ferramenta: SQL, contrato de API, regressão visual, observabilidade, HTTP, carga, acessibilidade, segurança, massa de teste e estados.
- `/boards` — board Kanban/Scrum pessoal e demonstração pública.
- `/perfil` e `/portfolio/:username` — progresso e portfólio.

## Desenvolvimento e verificação

```bash
bun test packages/web
bun run lint
bun run build
```

O Supabase é usado para autenticação, progresso, evidências e dados persistentes. As migrações do produto ficam em `packages/web/supabase/migrations`; aplique `0030_atomic_lab_completion.sql` antes de publicar esta versão da aplicação. Confirme o histórico no projeto Supabase correto antes de validar fluxos autenticados. Configure as variáveis usando `packages/web/.env.example`.

`packages/api` é uma API alvo para exercícios. A API de produto vive nas rotas `/api/v1/*` de `packages/web`.

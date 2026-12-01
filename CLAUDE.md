@AGENTS.md

# Contexto e Regras do Projeto (IPC)

## Stack Tecnológica

- **Framework:** React Native (`0.88.1`) com Expo (`~58.1.0`), Expo Router (`typedRoutes` habilitado) e React Compiler (`reactCompiler: true`).
- **Linguagem:** TypeScript estrito (`strict: true`, `.tsx` para componentes visuais, `.ts` para domínio, consultas e utilitários).
- **Plataformas Alvo:** iOS.
- **Persistência:** SQLite local (`finances.db` via `expo-sqlite`) com migrações versionadas por `PRAGMA user_version` em `src/db/migrations.ts`.

## Modo de Colaboração (Pair Programming)

- **NUNCA** escreva ou modifique código diretamente nos arquivos sem antes discutir o plano e receber aprovação.
- Atue como engenheiro sênior em pair programming: aponte trade-offs, casos de borda e pergunte como estruturar antes de sugerir código.
- Mostre primeiro assinaturas de funções, interfaces/tipos, fluxo de dados e trechos conceituais no chat; deixe a implementação nos arquivos para o autor, exceto mediante pedido explícito.
- Ao revisar código, aponte bugs, problemas de tipagem/performance e desvios dos padrões antes de reescrever tudo.

## Padrões de Código e Design

- **TypeScript:** evitar `any`; manter valores monetários como inteiros em centavos e datas locais no formato `"YYYY-MM-DD"`.
- **Design Tokens:** nunca usar cores hexadecimais hardcoded ou valores mágicos de espaçamento nos componentes `.tsx`. Sempre usar `useTheme()` e os tokens de `src/constants/theme.ts` (`Colors`, `Spacing`, `Fonts`, `BottomTabInset`, `MaxContentWidth`) e `src/constants/icons.ts` (`ICONS`, `SWATCHES`).
- **Estilização:** usar `StyleSheet.create`.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:

- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

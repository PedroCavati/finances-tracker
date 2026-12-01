---
name: Tarefa / Card Técnico (IPC)
about: Template enxuto para features, correções e tarefas técnicas no fluxo solo
title: '[feat/fix/chore]: '
labels: ''
assignees: ''
---

## Objetivo

<!-- Descreva em 1 frase o que será entregue e por quê -->

## Contexto & Arquitetura

- **Arquivos alvo:** `src/app/...`, `src/components/...`, `src/db/...`, `src/lib/...`
- **Dependências / Migrações:** <!-- Ex.: Nenhuma nova | Exige incremento em PRAGMA user_version (src/db/migrations.ts) -->
- **Design / Tokens:** <!-- Ex.: docs/design/... | Colors.*, Spacing.*, Shadows.card, ICONS.* -->

## Critérios de Aceite

- [ ] Comportamento principal implementado conforme esperado (valores em centavos inteiros e datas `YYYY-MM-DD`)
- [ ] Layout validado no iOS (Xcode Simulator) e Android (`SafeArea`, teclado e `elevation`)
- [ ] Estados de erro, carregamento e lista vazia tratados
- [ ] `npm run typecheck` (`tsc --noEmit`), `npx expo lint` e `npm test` passam sem erros

## Notas de Pair Programming (Claude / Gemini)

- **Casos de borda / riscos:** <!-- Ex.: virada de mês, feriados, diferença Alert.prompt iOS vs Android -->
- **Graphify (`graphify query`):** <!-- Componentes impactados -->

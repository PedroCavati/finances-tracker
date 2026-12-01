# ADR 001: Persistência SQLite local, valores em centavos inteiros e datas locais

- **Status:** Aceito
- **Data:** 2026-11-30

## Contexto
O IPC é um aplicativo pessoal de finanças desenvolvido para **uso totalmente offline e distribuição por deploy manual** neste momento (sem previsão imediata de lançamento nas lojas), onde todos os dados residem exclusivamente no aparelho do usuário. Em aplicativos financeiros:
- Valores em ponto flutuante (`float` / `REAL`) causam erros de arredondamento (ex.: `0.1 + 0.2 !== 0.3`).
- Timestamps UTC para datas de competência (como dia de uma transação, vencimento de fatura ou mês do orçamento) podem deslocar o dia ao converter entre fusos horários.
- Alterações no schema do banco precisam evoluir sem perder dados já gravados no aparelho.

## Decisão Tomada
1. **Banco local em SQLite (`finances.db` via `expo-sqlite`):** sem backend ou sincronização em nuvem no escopo atual.
2. **Migrações incrementais via `PRAGMA user_version` (`src/db/migrations.ts`):** cada alteração de schema é adicionada ao final do array `MIGRATIONS`. Migrações já publicadas nunca são editadas.
3. **Valores monetários como inteiros em centavos (`INTEGER`):** toda entrada é convertida para centavos (`src/lib/money.ts`) antes de persistir e só é dividida por `100` na formatação para exibição.
4. **Datas de negócio como texto `"YYYY-MM-DD"` no fuso local (`TEXT`):** datas de transações, recorrências e faturas são manipuladas sem conversão UTC (`src/lib/dates.ts`), mantendo `"YYYY-MM"` como chave mensal de orçamento.

## Consequências
- **Positivas:** zero erro de arredondamento em somas, parcelas e saldos; filtros mensais e vencimentos não sofrem deslocamento de fuso horário; evolução segura do banco local entre atualizações do app.
- **Negativas / Cuidados:** toda entrada numérica e query SQL precisa respeitar a escala em centavos; ordenação/comparação de datas depende de manter estritamente o formato ISO `"YYYY-MM-DD"`.

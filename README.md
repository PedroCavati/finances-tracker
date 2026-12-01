# Finances Tracker

Aplicativo pessoal de controle financeiro para celular, desenvolvido com **Expo (React Native)**, **TypeScript** e **SQLite local**. Todos os dados residem exclusivamente no dispositivo, sem backend ou sincronização em nuvem.

## Funcionalidades

- **Contas e Cartões de Crédito:** gerenciamento de contas correntes, poupança, dinheiro, investimentos e cartões de crédito com cálculo automático de fechamento, vencimento em dias úteis, limite disponível e abatimento FIFO de faturas.
- **Lançamentos e Parcelamentos:** registro de despesas, receitas e transferências entre contas, incluindo compras parceladas com ajuste manual de parcelas individuais.
- **Recorrências:** lançamentos semanais, mensais ou anuais com suporte a dias úteis (dia útil anterior, seguinte ou N-ésimo dia útil do mês), lançamento automático ou sob confirmação.
- **Orçamentos e Alertas:** definição de limites mensais por categoria (com suporte a subcategorias), acompanhamento de gastos previstos e notificações locais ao atingir 80% e 100% do limite.
- **Lembretes Locais:** notificações agendadas localmente para recorrências e vencimento de faturas.

## Pré-requisitos (macOS)

- **Node.js** (LTS) e **Watchman** (`brew install watchman`)
- **iOS:** Xcode instalado com iOS Simulator e CocoaPods
- **Android:** Android Studio com SDK e emulador configurados

## Como rodar

```bash
npm install
npx expo run:ios
```

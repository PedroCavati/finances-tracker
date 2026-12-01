# IPC

App pessoal de finanças para celular, feito com Expo (React Native) e SQLite local.
Os dados ficam só no aparelho.

## Pré-requisitos (macOS)

- **Node.js** (LTS) e **Watchman** (`brew install watchman`)
- **iOS:** Xcode instalado com iOS Simulator e CocoaPods
- **Android (quando aplicável):** Android Studio com SDK e emulador configurados

## Rodar

```bash
npm install
npx expo run:ios
```

Depois de mudar ícone, splash, nome ou plugins no `app.json`, regenere a pasta nativa:

```bash
npx expo prebuild --clean --platform ios
```

## Verificações

```bash
npx tsc --noEmit
npx expo lint
npx expo-doctor
```

## Banco de dados local

- Os dados são salvos localmente em `finances.db` (`expo-sqlite`).
- O schema evolui por migrações incrementais em `src/db/migrations.ts` controladas via `PRAGMA user_version` — **nunca edite uma migração já publicada**; adicione uma nova ao final da lista.
- Valores monetários são armazenados como inteiros em **centavos** e datas como texto **`YYYY-MM-DD`** no fuso local (detalhes em [docs/adr/001-sqlite-centavos-e-datas-locais.md](docs/adr/001-sqlite-centavos-e-datas-locais.md)).

## Estrutura

- `src/app/`: telas (Expo Router). `(tabs)/` são as abas; os outros arquivos são modais e telas da pilha.
- `src/components/`: componentes de interface.
- `src/db/`: migrações, tipos e consultas do banco.
- `src/lib/`: regras do app (datas, dinheiro, recorrências, cartão, lembretes).
- `docs/adr/`: registros de decisões arquiteturais (ADRs).
- `assets/app.icon`: ícone do iOS (Icon Composer). `assets/images/splash.png`: tela de abertura.

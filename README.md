# IPC

App pessoal de finanças para iPhone, feito com Expo (React Native) e SQLite local.
Os dados ficam só no aparelho.

## Rodar

```bash
npm install
npx expo run:ios
```

Depois de mudar ícone, splash, nome ou plugins no `app.json`, regenere a pasta nativa:

```bash
npx expo prebuild --clean --platform ios
```

## Estrutura

- `src/app/`: telas (Expo Router). `(tabs)/` são as abas; os outros arquivos são modais e telas da pilha.
- `src/components/`: componentes de interface.
- `src/db/`: migrações, tipos e consultas do banco.
- `src/lib/`: regras do app (datas, dinheiro, recorrências, cartão, lembretes).
- `assets/app.icon`: ícone do iOS (Icon Composer). `assets/images/splash.png`: tela de abertura.

# ADR 002: Notificações 100% locais e reagendamento centralizado

- **Status:** Aceito
- **Data:** 2026-11-30

## Contexto
Alinhado ao modelo atual do IPC (app 100% offline com deploy manual, conforme o ADR 001), o aplicativo precisa enviar dois tipos de aviso ao usuário sem depender de backend:
1. **Alertas imediatos de orçamento** (quando um gasto atinge ou passa o limite configurado).
2. **Lembretes agendados** (recorrências com "Avisar no dia" e faturas de cartão na véspera e no dia do vencimento).

Como o iOS impõe um limite máximo de 64 notificações locais agendadas por aplicativo, agendar notificações diretamente nas telas ou sem controle centralizado causaria avisos duplicados, desatualizados (ex.: fatura já paga continuando a notificar) ou estouro do limite do sistema.

## Decisão Tomada
1. **Apenas notificações locais (`enableRemoteNotifications: false` no `app.json`):** sem servidor de push remoto nesta fase offline/manual (decisão passível de revisão quando o lançamento nas lojas estiver iminente). Canal `alerts` configurado para Android e handler em foreground no iOS em `src/lib/notifications.ts`.
2. **Reagendamento centralizado por eventos de dados (`src/components/recurrence-runner.tsx` + `src/lib/reminders.ts`):** sempre que o banco muda (`useDataVersion` em `src/db/events.ts`), `RecurrenceRunner` aguarda um *debounce* de `1000ms` e executa `syncReminders(db)`.
3. **Substituição segura por prefixo de ID:** `syncReminders` cancela apenas notificações agendadas com prefixo `recurrence:` ou `bill:` (preservando notificações imediatas de orçamento) e reagenda em ordem cronológica até o teto de `50` lembretes dentro de uma janela de `60` dias à frente.
4. **Padrão inicial de horário e som (MVP):** todos os lembretes disparam às `9h` (`REMINDER_HOUR = 9`) e de forma silenciosa (`shouldPlaySound: false`, sem badge). A customização de horário pelo usuário e a diferenciação de som conforme o tipo de notificação ficam previstas para evoluções futuras.

## Consequências
- **Positivas:** editar uma recorrência, lançar uma compra ou pagar uma fatura atualiza ou cancela automaticamente os lembretes pendentes; evita duplicidade e respeita com folga o limite de 64 notificações do iOS.
- **Negativas / Cuidados:** telas e módulos não devem chamar `Notifications.scheduleNotificationAsync` para lembretes recorrentes ou faturas fora de `src/lib/reminders.ts`; se o usuário ficar mais de 60 dias sem abrir o app, os lembretes além dessa janela não estarão agendados até a próxima abertura.

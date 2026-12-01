import { describe, expect, it } from '@jest/globals';
import {
  billMonthOf,
  billRange,
  closingDate,
  defaultBillMonth,
  describeBill,
  distributeInstallments,
  dueDate,
  installmentDates,
  shiftMonth,
  splitInstallments,
  summarizeBills,
  usedLimit,
  type BillingCard,
  type CardMovement,
} from '../../src/lib/credit-card';

describe('credit-card', () => {
  describe('datas de fechamento, vencimento e corte', () => {
    it('calcula fechamento com clamping em fevereiro', () => {
      expect(closingDate('2026-02', 31)).toBe('2026-02-28');
      expect(closingDate('2026-12', 10)).toBe('2026-12-10');
    });

    it('calcula vencimento no mesmo mês ou no mês seguinte e ajusta dia não útil', () => {
      // Fecha dia 3, vence dia 10 (mesmo mês) -> 2026-12-10 (quinta, dia útil)
      expect(dueDate('2026-12', 3, 10)).toBe('2026-12-10');
      // Fecha dia 28, vence dia 5 (mês seguinte: 2026-12-05 é sábado -> segunda 2026-12-07)
      expect(dueDate('2026-11', 28, 5)).toBe('2026-12-07');
    });

    it('compra no próprio dia do fechamento entra na fatura seguinte', () => {
      expect(billMonthOf('2026-11-09', 10)).toBe('2026-11');
      expect(billMonthOf('2026-11-10', 10)).toBe('2026-12');
    });

    it('retorna o intervalo inclusivo de compras da fatura', () => {
      expect(billRange('2026-12', 10)).toEqual({
        start: '2026-11-10',
        end: '2026-12-09',
      });
    });

    it('desloca meses corretamente', () => {
      expect(shiftMonth('2026-12', 1)).toBe('2027-01');
      expect(shiftMonth('2026-01', -1)).toBe('2025-12');
    });
  });

  describe('parcelamento', () => {
    it('gera datas mensais mantendo dia original com clamping', () => {
      expect(installmentDates('2026-01-31', 3)).toEqual([
        '2026-01-31',
        '2026-02-28',
        '2026-03-31',
      ]);
    });

    it('divide centavos colocando o resto na 1ª parcela', () => {
      expect(splitInstallments(10000, 3)).toEqual([3334, 3333, 3333]);
      expect(splitInstallments(10000, 2)).toEqual([5000, 5000]);
    });

    it('distribui parcelas restantes quando algumas foram editadas manualmente', () => {
      expect(distributeInstallments(10000, [4000, null, null])).toEqual({
        ok: true,
        amounts: [4000, 3000, 3000],
      });
      expect(distributeInstallments(10000, [5000, 5000])).toEqual({
        ok: true,
        amounts: [5000, 5000],
      });
    });

    it('retorna erro quando parcelas fixas estouram o total ou deixam menos de 1 centavo por parcela livre', () => {
      expect(distributeInstallments(10000, [6000, 5000])).toEqual({
        ok: false,
        difference: -1000,
      });
      expect(distributeInstallments(10000, [10000, null])).toEqual({
        ok: false,
        difference: -1,
      });
    });
  });

  describe('summarizeBills, usedLimit e defaultBillMonth', () => {
    const card: BillingCard = {
      id: 1,
      initial_balance: 0,
      closing_day: 10,
      due_day: 17,
    };

    const movements: CardMovement[] = [
      {
        date: '2026-10-15',
        kind: 'expense',
        amount: 20000,
        account_id: 1,
        to_account_id: null,
      }, // fatura 2026-11
      {
        date: '2026-10-20',
        kind: 'income',
        amount: 5000,
        account_id: 1,
        to_account_id: null,
      }, // estorno fatura 2026-11 (líquido 150,00)
      {
        date: '2026-11-12',
        kind: 'expense',
        amount: 30000,
        account_id: 1,
        to_account_id: null,
      }, // fatura 2026-12
      {
        date: '2026-11-14',
        kind: 'transfer',
        amount: 10000,
        account_id: 2,
        to_account_id: 1,
      }, // pagamento parcial
    ];

    it('calcula status, abatimento FIFO de pagamentos e estornos entre faturas', () => {
      const bills = summarizeBills(
        card,
        movements,
        ['2026-11', '2026-12', '2027-01'],
        '2026-11-15',
      );

      expect(bills[0]).toMatchObject({
        month: '2026-11',
        total: 15000,
        paid: 10000,
        status: 'partial',
      });
      expect(bills[1]).toMatchObject({
        month: '2026-12',
        total: 30000,
        paid: 0,
        status: 'open',
      });
      expect(bills[2]).toMatchObject({
        month: '2027-01',
        total: 0,
        paid: 0,
        status: 'future',
      });
      expect(describeBill(bills[0])).toBe('Paga em parte · vence 17/11');
    });

    it('marca fatura como vencida após a data de vencimento e prioriza na tela inicial', () => {
      expect(defaultBillMonth(card, movements, '2026-11-15')).toBe('2026-11'); // ainda falta pagar

      const [overdueBill] = summarizeBills(
        card,
        movements,
        ['2026-11'],
        '2026-11-20',
      );
      expect(overdueBill.status).toBe('overdue');
      expect(describeBill(overdueBill)).toBe('Fatura vencida em 17/11');
    });

    it('calcula o limite em uso considerando compras futuras e pagamentos até hoje', () => {
      const withFuturePayment: CardMovement[] = [
        ...movements,
        {
          date: '2026-12-01',
          kind: 'transfer',
          amount: 5000,
          account_id: 2,
          to_account_id: 1,
        }, // futuro, não abate hoje
      ];
      // 20000 - 5000 + 30000 - 10000 = 35000
      expect(usedLimit(card, withFuturePayment, '2026-11-15')).toBe(35000);
    });
  });
});

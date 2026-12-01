import { afterAll, beforeAll, describe, expect, it, jest } from '@jest/globals';
import {
  addDays,
  addMonthsClamped,
  formatDayLabel,
  formatMonth,
  formatMonthShort,
  formatShortDate,
  monthKey,
  monthRange,
  parseISODate,
  toISODate,
} from '../../src/lib/dates';

describe('dates', () => {
  describe('conversão local sem deslocamento UTC', () => {
    it('converte entre Date e ISO local corretamente', () => {
      const date = parseISODate('2026-11-26');
      expect(date.getFullYear()).toBe(2026);
      expect(date.getMonth()).toBe(10);
      expect(date.getDate()).toBe(26);
      expect(toISODate(date)).toBe('2026-11-26');
    });

    it('extrai monthKey', () => {
      expect(monthKey('2026-11-26')).toBe('2026-11');
    });
  });

  describe('addDays e addMonthsClamped', () => {
    it('soma e subtrai dias cruzando meses e anos', () => {
      expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
      expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
      expect(addDays('2024-03-01', -1)).toBe('2024-02-29'); // ano bissexto
    });

    it('limita o dia ao último dia do mês destino (clamping)', () => {
      expect(addMonthsClamped('2026-01-31', 1)).toBe('2026-02-28');
      expect(addMonthsClamped('2024-01-31', 1)).toBe('2024-02-29'); // bissexto
      expect(addMonthsClamped('2026-01-31', 3)).toBe('2026-04-30');
    });
  });

  describe('monthRange', () => {
    it('calcula início e fim do mês atual e com deslocamento', () => {
      expect(monthRange('2026-02-15')).toEqual({
        start: '2026-02-01',
        end: '2026-02-28',
      });
      expect(monthRange('2026-12-10', 1)).toEqual({
        start: '2027-01-01',
        end: '2027-01-31',
      });
      expect(monthRange('2026-01-10', -1)).toEqual({
        start: '2025-12-01',
        end: '2025-12-31',
      });
    });
  });

  describe('formatação de rótulos', () => {
    beforeAll(() => {
      jest.useFakeTimers();
      jest.setSystemTime(new Date(2026, 10, 26, 12, 0, 0)); // 2026-11-26 (quinta)
    });

    afterAll(() => {
      jest.useRealTimers();
    });

    it('formata Hoje, Ontem, Amanhã e datas no mesmo ano vs outro ano', () => {
      expect(formatDayLabel('2026-11-26')).toBe('Hoje');
      expect(formatDayLabel('2026-11-25')).toBe('Ontem');
      expect(formatDayLabel('2026-11-27')).toBe('Amanhã');
      expect(formatDayLabel('2026-11-20')).toBe('sex, 20 de novembro');
      expect(formatDayLabel('2026-11-20', { short: true })).toBe('sex, 20 nov');
      expect(formatDayLabel('2025-11-20')).toBe('qui, 20 de novembro de 2025');
      expect(formatDayLabel('2025-11-20', { short: true })).toBe(
        'qui, 20 nov 2025',
      );
    });

    it('formata mês longo, mês curto e data curta', () => {
      expect(formatMonth('2026-11-26')).toBe('Novembro de 2026');
      expect(formatMonthShort('2026-12-01')).toBe('dez/26');
      expect(formatShortDate('2026-11-25')).toBe('25/11/2026');
    });
  });
});

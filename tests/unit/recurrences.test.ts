import { describe, expect, it } from '@jest/globals';

import {
  actualDate,
  describeSchedule,
  nextOccurrence,
  occurrencesUntil,
} from '../../src/lib/recurrences';

describe('recurrences', () => {
  describe('nextOccurrence', () => {
    it('avança 7 dias em recorrências semanais', () => {
      expect(nextOccurrence('weekly', '2026-11-02', '2026-11-02')).toBe(
        '2026-11-09',
      );
    });

    it('preserva o dia âncora 31 após passar por fevereiro ou meses de 30 dias', () => {
      expect(nextOccurrence('monthly', '2026-01-31', '2026-01-31')).toBe(
        '2026-02-28',
      );
      expect(nextOccurrence('monthly', '2026-01-31', '2026-02-28')).toBe(
        '2026-03-31',
      );
      expect(nextOccurrence('monthly', '2026-01-31', '2026-04-30')).toBe(
        '2026-05-31',
      );
    });

    it('avança 1 ano em recorrências anuais respeitando ano bissexto', () => {
      expect(nextOccurrence('yearly', '2024-02-29', '2024-02-29')).toBe(
        '2025-02-28',
      );
      expect(nextOccurrence('yearly', '2024-02-29', '2027-02-28')).toBe(
        '2028-02-29',
      );
    });
  });

  describe('actualDate e occurrencesUntil', () => {
    it('calcula data real no N-ésimo dia útil do mês', () => {
      const schedule = {
        frequency: 'monthly' as const,
        anchor_date: '2026-12-01',
        business_days: 'none' as const,
        business_day_n: 5,
      };
      // 5º dia útil de dezembro de 2026 = 2026-12-07
      expect(actualDate(schedule, '2026-12-01')).toBe('2026-12-07');
    });

    it('ajusta para dia útil seguinte ou anterior quando cai em feriado/fim de semana', () => {
      // 2026-11-20 é sexta (feriado Consciência Negra)
      expect(
        actualDate(
          {
            frequency: 'monthly',
            anchor_date: '2026-11-20',
            business_days: 'next',
            business_day_n: null,
          },
          '2026-11-20',
        ),
      ).toBe('2026-11-23');

      expect(
        actualDate(
          {
            frequency: 'monthly',
            anchor_date: '2026-11-20',
            business_days: 'previous',
            business_day_n: null,
          },
          '2026-11-20',
        ),
      ).toBe('2026-11-19');
    });

    it('lista ocorrências até a data limite incluindo antecipação de dia útil anterior', () => {
      const schedule = {
        frequency: 'monthly' as const,
        anchor_date: '2026-11-20',
        business_days: 'previous' as const,
        business_day_n: null,
      };
      // Nominal 2026-11-20 antecipa para 2026-11-19 -> entra quando until = 2026-11-19
      expect(occurrencesUntil(schedule, '2026-11-20', '2026-11-19')).toEqual([
        { nominal: '2026-11-20', date: '2026-11-19' },
      ]);
    });
  });

  describe('describeSchedule', () => {
    it('formata descrições legíveis em português para cada regra', () => {
      expect(
        describeSchedule({
          frequency: 'weekly',
          anchor_date: '2026-11-30', // segunda
          business_days: 'none',
          business_day_n: null,
        }),
      ).toBe('Toda segunda');

      expect(
        describeSchedule({
          frequency: 'monthly',
          anchor_date: '2026-11-10',
          business_days: 'next',
          business_day_n: null,
        }),
      ).toBe('Todo dia 10 (ou dia útil seguinte)');

      expect(
        describeSchedule({
          frequency: 'monthly',
          anchor_date: '2026-11-01',
          business_days: 'none',
          business_day_n: 5,
        }),
      ).toBe('5º dia útil do mês');
    });
  });
});

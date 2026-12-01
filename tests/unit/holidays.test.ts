import { describe, expect, it } from '@jest/globals';
import {
  isBusinessDay,
  nthBusinessDay,
  toBusinessDay,
} from '../../src/lib/holidays';

describe('holidays', () => {
  describe('isBusinessDay', () => {
    it('identifica fins de semana como dias não úteis', () => {
      expect(isBusinessDay('2026-11-28')).toBe(false); // sábado
      expect(isBusinessDay('2026-11-29')).toBe(false); // domingo
      expect(isBusinessDay('2026-11-30')).toBe(true); // segunda normal
    });

    it('identifica feriados nacionais fixos (incluindo Consciência Negra)', () => {
      expect(isBusinessDay('2026-01-01')).toBe(false); // Confraternização Universal
      expect(isBusinessDay('2026-04-21')).toBe(false); // Tiradentes
      expect(isBusinessDay('2026-11-20')).toBe(false); // Consciência Negra (sexta)
      expect(isBusinessDay('2026-12-25')).toBe(false); // Natal
    });

    it('identifica feriados móveis (Carnaval, Sexta-feira Santa e Corpus Christi em 2026)', () => {
      // Páscoa 2026 = 2026-04-05
      expect(isBusinessDay('2026-02-16')).toBe(false); // segunda de Carnaval
      expect(isBusinessDay('2026-02-17')).toBe(false); // terça de Carnaval
      expect(isBusinessDay('2026-04-03')).toBe(false); // Sexta-feira Santa
      expect(isBusinessDay('2026-06-04')).toBe(false); // Corpus Christi
    });
  });

  describe('toBusinessDay', () => {
    it('avança ou retrocede corretamente pulando feriados e fins de semana', () => {
      // 2026-11-20 é sexta (feriado), 21 sáb, 22 dom -> próximo útil é segunda 23
      expect(toBusinessDay('2026-11-20', 'next')).toBe('2026-11-23');
      // anterior útil é quinta 19
      expect(toBusinessDay('2026-11-20', 'previous')).toBe('2026-11-19');
      // dia útil permanece inalterado
      expect(toBusinessDay('2026-11-19', 'next')).toBe('2026-11-19');
    });
  });

  describe('nthBusinessDay', () => {
    it('calcula o 5º dia útil do mês corretamente', () => {
      // Dezembro de 2026: dia 1 (ter), 2 (qua), 3 (qui), 4 (sex), 5 (sáb), 6 (dom), 7 (seg = 5º dia útil)
      expect(nthBusinessDay('2026-12-15', 5)).toBe('2026-12-07');
    });
  });
});

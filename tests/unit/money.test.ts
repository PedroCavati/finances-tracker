import { describe, expect, it } from '@jest/globals';
import {
  centsToInput,
  formatMoney,
  formatSignedMoney,
  parseMoneyInput,
} from '../../src/lib/money';

describe('money', () => {
  describe('formatMoney', () => {
    it('formata valores positivos, zero e negativos com sinal de menos tipográfico', () => {
      expect(formatMoney(0)).toBe('R$\u00a00,00');
      expect(formatMoney(123456)).toBe('R$\u00a01.234,56');
      expect(formatMoney(-75510)).toBe('−R$\u00a0755,10');
    });
  });

  describe('formatSignedMoney', () => {
    it('adiciona sinal explícito apenas quando diferente de zero', () => {
      expect(formatSignedMoney(0)).toBe('R$\u00a00,00');
      expect(formatSignedMoney(1000)).toBe('+R$\u00a010,00');
      expect(formatSignedMoney(-1000)).toBe('−R$\u00a010,00');
    });
  });

  describe('parseMoneyInput', () => {
    it('converte formatos brasileiros e americanos para centavos inteiros', () => {
      expect(parseMoneyInput('33,50')).toBe(3350);
      expect(parseMoneyInput('33.50')).toBe(3350);
      expect(parseMoneyInput('1.200')).toBe(120000);
      expect(parseMoneyInput('R$ 1.200,5')).toBe(120050);
      expect(parseMoneyInput('0,05')).toBe(5);
      expect(parseMoneyInput(',99')).toBe(99);
    });

    it('retorna null quando não há dígitos', () => {
      expect(parseMoneyInput('')).toBeNull();
      expect(parseMoneyInput('R$ ,')).toBeNull();
      expect(parseMoneyInput('abc')).toBeNull();
    });
  });

  describe('centsToInput', () => {
    it('converte centavos para string editável com vírgula', () => {
      expect(centsToInput(3350)).toBe('33,50');
      expect(centsToInput(5)).toBe('0,05');
      expect(centsToInput(0)).toBe('0,00');
    });
  });
});

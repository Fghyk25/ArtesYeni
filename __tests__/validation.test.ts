// Simple validation tests
import { validateField, validateForm, patterns, commonRules } from '../utils/validation';

describe('Validation Utils', () => {
  describe('validateField', () => {
    it('should validate required field', () => {
      const result = validateField('', { required: true });
      expect(result).toBe('Bu alan zorunludur');
    });

    it('should pass required validation', () => {
      const result = validateField('test', { required: true });
      expect(result).toBeNull();
    });

    it('should validate minLength', () => {
      const result = validateField('ab', { minLength: 3 });
      expect(result).toBe('Bu alan en az 3 karakter olmalıdır');
    });

    it('should validate maxLength', () => {
      const result = validateField('abcdef', { maxLength: 5 });
      expect(result).toBe('Bu alan en fazla 5 karakter olabilir');
    });

    it('should validate pattern', () => {
      const result = validateField('abc', { pattern: /^\d+$/ });
      expect(result).toBe('Geçersiz format');
    });

    it('should validate custom rule', () => {
      const result = validateField('test', {
        custom: (value) => value === 'test' ? null : 'Custom error'
      });
      expect(result).toBeNull();
    });
  });

  describe('validateForm', () => {
    it('should validate multiple fields', () => {
      const data = { name: '', email: 'test@test.com' };
      const rules = {
        name: { required: true },
        email: { required: true, pattern: /^[^@]+@[^@]+\.[^@]+$/ }
      };

      const result = validateForm(data, rules);
      expect(result.isValid).toBe(false);
      expect(result.errors.name).toBe('Bu alan zorunludur');
      expect(result.errors.email).toBeUndefined();
    });

    it('should pass validation for all fields', () => {
      const data = { name: 'Test', email: 'test@test.com' };
      const rules = {
        name: { required: true },
        email: { required: true, pattern: /^[^@]+@[^@]+\.[^@]+$/ }
      };

      const result = validateForm(data, rules);
      expect(result.isValid).toBe(true);
      expect(Object.keys(result.errors)).toHaveLength(0);
    });
  });

  describe('patterns', () => {
    it('should validate phone pattern', () => {
      expect(patterns.phone.test('05551234567')).toBe(true);
      expect(patterns.phone.test('5551234567')).toBe(true);
      expect(patterns.phone.test('123456')).toBe(false);
    });

    it('should validate TC Kimlik pattern', () => {
      expect(patterns.tcKimlik.test('12345678901')).toBe(true);
      expect(patterns.tcKimlik.test('1234567890')).toBe(false);
    });

    it('should validate hizmetNo pattern', () => {
      expect(patterns.hizmetNo.test('12345678')).toBe(true);
      expect(patterns.hizmetNo.test('123456789012')).toBe(true);
      expect(patterns.hizmetNo.test('1234567')).toBe(false);
    });
  });

  describe('commonRules', () => {
    it('should validate hizmetNo rule', () => {
      const result = validateField('12345678', commonRules.hizmetNo);
      expect(result).toBeNull();

      const invalidResult = validateField('1234567', commonRules.hizmetNo);
      expect(invalidResult).toBeTruthy();
    });

    it('should validate telefon rule', () => {
      const result = validateField('05551234567', commonRules.telefon);
      expect(result).toBeNull();

      const invalidResult = validateField('123456', commonRules.telefon);
      expect(invalidResult).toBeTruthy();
    });

    it('should validate kilometre rule', () => {
      const result = validateField('1000', commonRules.kilometre);
      expect(result).toBeNull();

      const invalidResult = validateField('-100', commonRules.kilometre);
      expect(invalidResult).toBeTruthy();
    });
  });
});
export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: string) => string | null;
}

export interface ValidationRules {
  [key: string]: ValidationRule;
}

export interface ValidationResult {
  isValid: boolean;
  errors: { [key: string]: string };
}

export const validateField = (value: string, rules: ValidationRule): string | null => {
  if (rules.required && (!value || value.trim() === '')) {
    return 'Bu alan zorunludur';
  }

  if (rules.minLength && value.length < rules.minLength) {
    return `Bu alan en az ${rules.minLength} karakter olmalıdır`;
  }

  if (rules.maxLength && value.length > rules.maxLength) {
    return `Bu alan en fazla ${rules.maxLength} karakter olabilir`;
  }

  if (rules.pattern && !rules.pattern.test(value)) {
    return 'Geçersiz format';
  }

  if (rules.custom) {
    return rules.custom(value);
  }

  return null;
};

export const validateForm = (data: { [key: string]: string }, rules: ValidationRules): ValidationResult => {
  const errors: { [key: string]: string } = {};
  let isValid = true;

  Object.keys(rules).forEach(field => {
    const error = validateField(data[field] || '', rules[field]);
    if (error) {
      errors[field] = error;
      isValid = false;
    }
  });

  return { isValid, errors };
};

// Common validation patterns
export const patterns = {
  phone: /^(\+90|0)?[0-9]{10}$/,
  tcKimlik: /^[0-9]{11}$/,
  vergiNo: /^[0-9]{10}$/,
  hizmetNo: /^[0-9]{8,12}$/,
  plaka: /^[0-9]{2}[A-Z]{1,3}[0-9]{1,4}$/
};

// Common validation rules
export const commonRules = {
  hizmetNo: {
    required: true,
    pattern: patterns.hizmetNo,
    custom: (value: string) => {
      const num = parseInt(value);
      if (isNaN(num) || num < 10000000 || num > 999999999999) {
        return 'Hizmet no 8-12 haneli bir sayı olmalıdır';
      }
      return null;
    }
  },
  tcKimlik: {
    required: true,
    pattern: patterns.tcKimlik,
    custom: (value: string) => {
      if (value.length !== 11) return 'TC Kimlik 11 haneli olmalıdır';
      
      // TC Kimlik algoritması
      let sum = 0;
      for (let i = 0; i < 10; i++) {
        sum += parseInt(value[i]) * (i % 2 === 0 ? 1 : 2);
      }
      
      const tenthDigit = (sum % 10).toString();
      if (tenthDigit !== value[9]) return 'Geçersiz TC Kimlik numarası';
      
      return null;
    }
  },
  vergiNo: {
    required: true,
    pattern: patterns.vergiNo
  },
  telefon: {
    required: true,
    pattern: patterns.phone,
    custom: (value: string) => {
      const cleaned = value.replace(/\D/g, '');
      if (cleaned.length !== 10) return 'Telefon numarası 10 haneli olmalıdır';
      return null;
    }
  },
  plaka: {
    required: true,
    pattern: patterns.plaka
  },
  kilometre: {
    required: true,
    custom: (value: string) => {
      const num = parseInt(value);
      if (isNaN(num) || num < 0) return 'Kilometre pozitif bir sayı olmalıdır';
      return null;
    }
  }
};
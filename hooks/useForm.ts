import { useState, useCallback } from 'react';
import { ValidationRules, ValidationResult, validateForm } from '../utils/validation';

export interface UseFormOptions<T> {
  initialValues: T;
  validationRules?: ValidationRules;
  onSubmit?: (values: T) => void | Promise<void>;
}

export const useForm = <T extends Record<string, any>>({
  initialValues,
  validationRules,
  onSubmit
}: UseFormOptions<T>) => {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setFieldTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setValue = useCallback((name: keyof T, value: any) => {
    setValues(prev => ({ ...prev, [name]: value }));
    
    // Validate field if it has been touched
    if (touched[name as string] && validationRules?.[name as string]) {
      const { errors: fieldErrors } = validateForm(
        { ...values, [name]: value },
        { [name as string]: validationRules[name as string] }
      );
      setErrors(prev => ({ ...prev, [name]: fieldErrors[name as string] || '' }));
    }
  }, [values, touched, validationRules]);

  const setValuesBulk = useCallback((newValues: Partial<T>) => {
    setValues(prev => ({ ...prev, ...newValues }));
  }, []);

  const setFieldTouchedByName = useCallback((name: keyof T, isTouched = true) => {
    setFieldTouched(prev => ({ ...prev, [name]: isTouched }));
  }, []);

  const validate = useCallback((): ValidationResult => {
    if (!validationRules) return { isValid: true, errors: {} };
    
    const result = validateForm(values as any, validationRules);
    setErrors(result.errors);
    return result;
  }, [values, validationRules]);

  const handleSubmit = useCallback(async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    const validation = validate();
    if (!validation.isValid) {
      // Mark all fields as touched to show errors
      const allTouched = Object.keys(validationRules || {}).reduce((acc, key) => {
        acc[key] = true;
        return acc;
      }, {} as Record<string, boolean>);
      setFieldTouched(allTouched);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit?.(values);
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [values, validate, onSubmit, validationRules]);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setFieldTouched({});
    setIsSubmitting(false);
  }, [initialValues]);

  const getFieldProps = useCallback((name: keyof T) => ({
    value: values[name] || '',
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValue(name, e.target.value);
    },
    onBlur: () => setFieldTouchedByName(name, true),
    error: touched[name as string] ? errors[name as string] : undefined,
    required: validationRules?.[name as string]?.required
  }), [values, setValue, setFieldTouchedByName, touched, errors, validationRules]);

  return {
    values,
    errors,
    touched,
    isSubmitting,
    setValue,
    setValuesBulk,
    setFieldTouched: setFieldTouchedByName,
    validate,
    handleSubmit,
    reset,
    getFieldProps
  };
};
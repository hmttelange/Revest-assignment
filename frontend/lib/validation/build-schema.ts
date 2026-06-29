import { z, ZodTypeAny } from 'zod';
import { FormFieldConfig, getFieldKey } from '../types/form-field.types';

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,100}$/;

export function buildValidationSchema(fields: FormFieldConfig[]) {
  const shape: Record<string, ZodTypeAny> = {};

  for (const field of fields) {
    const key = getFieldKey(field);
    let rule = z.string();

    if (field.fieldType === 'TEXT') {
      if (field.minLength) {
        rule = rule.min(field.minLength, `Min ${field.minLength} characters`);
      }
      if (field.maxLength) {
        rule = rule.max(field.maxLength, `Max ${field.maxLength} characters`);
      }
      if (field.name.toLowerCase().includes('email')) {
        rule = rule.email('Invalid email address');
      }
    }

    shape[key] = field.required
      ? rule.min(1, `${field.name} is required`)
      : rule.optional().or(z.literal(''));
  }
  shape['password'] = z.string()
    .min(6, "Min 6 characters")
    .max(100, "Max 100 characters")
    .regex(
      passwordRegex,
      "Password must contain at least one uppercase letter, one number, and one special character (@$!%*?&)"
    );
  return z.object(shape);
}

export function getDefaultValues(fields: FormFieldConfig[]) {
  return fields.reduce<Record<string, string>>((acc, field) => {
    acc[getFieldKey(field)] = field.defaultValue ?? '';
    return acc;
  }, {});
}

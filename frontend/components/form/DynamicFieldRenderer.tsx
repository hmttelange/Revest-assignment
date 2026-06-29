'use client';

import { Control } from 'react-hook-form';
import { FormFieldConfig } from '@/lib/types/form-field.types';
import { TextFieldInput } from './fields/TextFieldInput';
import { SelectFieldInput } from './fields/SelectFieldInput';
import { RadioFieldInput } from './fields/RadioFieldInput';

interface Props {
  field: FormFieldConfig;
  control: Control<Record<string, string>>;
}

export function DynamicFieldRenderer({ field, control }: Props) {
  switch (field.fieldType) {
    case 'LIST':
      return <SelectFieldInput field={field} control={control} />;
    case 'RADIO':
      return <RadioFieldInput field={field} control={control} />;
    case 'TEXT':
    default:
      return <TextFieldInput field={field} control={control} />;
  }
}

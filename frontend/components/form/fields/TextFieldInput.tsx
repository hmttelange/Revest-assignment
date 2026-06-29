'use client';

import { Controller, Control } from 'react-hook-form';
import { TextField } from '@mui/material';
import { FormFieldConfig, getFieldKey } from '@/lib/types/form-field.types';

interface Props {
  field: FormFieldConfig;
  control: Control<Record<string, string>>;
}

export function TextFieldInput({ field, control }: Props) {
  const key = getFieldKey(field);
  return (
    <Controller
      name={key}
      control={control}
      render={({ field: rhfField, fieldState }) => (
        <TextField
          {...rhfField}
          label={field.name}
          fullWidth
          required={field.required}
          error={!!fieldState.error}
          helperText={fieldState.error?.message}
        />
      )}
    />
  );
}

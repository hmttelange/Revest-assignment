'use client';

import { Controller, Control } from 'react-hook-form';
import { FormControl, FormHelperText, InputLabel, MenuItem, Select } from '@mui/material';
import { FormFieldConfig, getFieldKey } from '@/lib/types/form-field.types';

interface Props {
  field: FormFieldConfig;
  control: Control<Record<string, string>>;
}

export function SelectFieldInput({ field, control }: Props) {
  const key = getFieldKey(field);
  const options = field.listOfValues1 ?? [];

  return (
    <Controller
      name={key}
      control={control}
      render={({ field: rhfField, fieldState }) => (
        <FormControl fullWidth error={!!fieldState.error} required={field.required}>
          <InputLabel>{field.name}</InputLabel>
          <Select {...rhfField} label={field.name}>
            {options.map((label, index) => (
              <MenuItem key={index} value={String(index)}>
                {label}
              </MenuItem>
            ))}
          </Select>
          {fieldState.error && <FormHelperText>{fieldState.error.message}</FormHelperText>}
        </FormControl>
      )}
    />
  );
}

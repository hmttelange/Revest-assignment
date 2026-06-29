'use client';

import { Controller, Control } from 'react-hook-form';
import {
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  Radio,
  RadioGroup,
} from '@mui/material';
import { FormFieldConfig, getFieldKey } from '@/lib/types/form-field.types';

interface Props {
  field: FormFieldConfig;
  control: Control<Record<string, string>>;
}

export function RadioFieldInput({ field, control }: Props) {
  const key = getFieldKey(field);
  const options = field.listOfValues1 ?? [];

  return (
    <Controller
      name={key}
      control={control}
      render={({ field: rhfField, fieldState }) => (
        <FormControl error={!!fieldState.error} required={field.required}>
          <FormLabel>{field.name}</FormLabel>
          <RadioGroup {...rhfField}>
            {options.map((label, index) => (
              <FormControlLabel
                key={index}
                value={String(index)}
                control={<Radio />}
                label={label}
              />
            ))}
          </RadioGroup>
          {fieldState.error && <FormHelperText>{fieldState.error.message}</FormHelperText>}
        </FormControl>
      )}
    />
  );
}

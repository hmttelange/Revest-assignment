'use client';

import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Alert, Button, Stack, TextField } from '@mui/material';
import formSchema from '@/data/form-schema.json';
import { FormFieldConfig } from '@/lib/types/form-field.types';
import { buildValidationSchema, getDefaultValues } from '@/lib/validation/build-schema';
import { DynamicFieldRenderer } from './DynamicFieldRenderer';
import { useLocalStorage } from '@/lib/hooks/useLocalStorage';

interface DynamicFormProps {
  onSubmit: (payload: Record<string, unknown>) => Promise<void>;
  submitLabel?: string;
}

export function DynamicForm({ onSubmit, submitLabel = 'Sign Up' }: DynamicFormProps) {
  const fields = formSchema.data as FormFieldConfig[];
  const schema = useMemo(() => buildValidationSchema(fields), [fields]);
  const defaultValues = useMemo(() => getDefaultValues(fields), [fields]);
  const [error, setError] = useState<string | null>(null);
  const [submissions, setSubmissions] = useLocalStorage<Array<Record<string, unknown>>>('form_submissions', []);

  const { control, handleSubmit, register, formState } = useForm<Record<string, string>>({
    defaultValues,
    resolver: zodResolver(schema),
  });

  const mapToSignupPayload = (data: Record<string, string>) => {
    const getTextValue = (id: number) => data[`field_${id}`] ?? '';
    const getListValue = (id: number, options?: string[]) => {
      const index = Number(data[`field_${id}`] ?? 0);
      return options?.[index] ?? '';
    };

    const genderField = fields.find((f) => f.name.toLowerCase().includes('gender'));

    return {
      fullName: getTextValue(1),
      email: getTextValue(2),
      password: data.password,
      gender: genderField ? getListValue(genderField.id, genderField.listOfValues1) : undefined,
      formData: data,
    };
  };

  const submitHandler = handleSubmit(async (data) => {
    setError(null);
    try {
      const payload = mapToSignupPayload(data);
      await onSubmit(payload);
      setSubmissions([
        ...submissions,
        { id: crypto.randomUUID(), submittedAt: new Date().toISOString(), data },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed');
    }
  });

  return (
    <form onSubmit={submitHandler}>
      <Stack spacing={2}>
        {fields.map((field) => (
          <DynamicFieldRenderer key={field.id} field={field} control={control} />
        ))}
        <TextField
          label="Password"
          type="password"
          required
          fullWidth
          {...register('password')}
          error={!!formState.errors.password}
          helperText={formState.errors.password?.message}
        />
        {error && <Alert severity="error">{error}</Alert>}
        <Button type="submit" variant="contained" size="large">
          {submitLabel}
        </Button>
      </Stack>
    </form>
  );
}

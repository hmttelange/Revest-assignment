'use client';

import { useRouter } from 'next/navigation';
import { Paper, Typography } from '@mui/material';
import { DynamicForm } from '@/components/form/DynamicForm';
import { useAuth } from '@/lib/auth/auth-context';

export default function HomePage() {
  const { signup } = useAuth();
  const router = useRouter();

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Create Account
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Fields are rendered dynamically from form-schema.json
      </Typography>
      <DynamicForm
        onSubmit={async (payload) => {
          const { fullName, email, password, gender } = payload as {
            fullName: string;
            email: string;
            password: string;
            gender?: string;
          };
          await signup({ fullName, email, password, gender });
          router.push('/orders');
        }}
      />
    </Paper>
  );
}

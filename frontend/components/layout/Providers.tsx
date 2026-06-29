'use client';

import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { AuthProvider } from '@/lib/auth/auth-context';
import { AppLayout } from '@/components/layout/AppLayout';

const theme = createTheme({
  typography: {
    fontFamily: 'Roboto, Helvetica, Arial, sans-serif',
  },
});

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <AppLayout>{children}</AppLayout>
      </AuthProvider>
    </ThemeProvider>
  );
}

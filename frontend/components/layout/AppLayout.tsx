'use client';

import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material';
import Link from 'next/link';
import { useAuth } from '@/lib/auth/auth-context';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, logout, user } = useAuth();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'grey.50' }}>
      <AppBar position="static" elevation={0}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Microservices App
          </Typography>
          <Button color="inherit" component={Link} href="/">
            Signup
          </Button>
          <Button color="inherit" component={Link} href="/login">
            Login
          </Button>
          <Button color="inherit" component={Link} href="/orders">
            Orders
          </Button>
          <Button color="inherit" component={Link} href="/submissions">
            Submissions
          </Button>
          {isAuthenticated && (
            <>
              <Typography variant="body2" sx={{ mx: 2 }}>
                {user?.fullName}
              </Typography>
              <Button color="inherit" onClick={() => logout()}>
                Logout
              </Button>
            </>
          )}
        </Toolbar>
      </AppBar>
      <Container maxWidth="sm" sx={{ py: 4 }}>
        {children}
      </Container>
    </Box>
  );
}

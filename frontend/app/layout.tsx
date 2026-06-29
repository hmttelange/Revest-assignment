import type { Metadata } from 'next';
import { Providers } from '@/components/layout/Providers';

export const metadata: Metadata = {
  title: 'Microservices Dynamic Form App',
  description: 'JSON-driven signup with cookie-based auth and order management',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/lib/store';
import { AppShell } from '@/components/layout/AppShell';
import { NotificationManager } from '@/components/layout/NotificationManager';

export const metadata: Metadata = {
  title: 'Admissions Tracker — MiM, Master’s & Early-Career MBA Deadlines',
  description:
    'Track fresher-friendly MiM, MS Finance, MS Analytics, MS Marketing, Deferred MBA, and Indian PGDM/PGP deadlines with live countdowns and Google Calendar sync.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans">
        <StoreProvider>
          <NotificationManager />
          <AppShell>{children}</AppShell>
        </StoreProvider>
      </body>
    </html>
  );
}

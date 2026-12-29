import type { Metadata, Viewport } from 'next';
import './globals.css';
import { StoreProvider } from '@/lib/store';
import { AppShell } from '@/components/layout/AppShell';
import { NotificationManager } from '@/components/layout/NotificationManager';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const metadata: Metadata = {
  title: 'Admissions Tracker — MiM, Master’s & Early-Career MBA Deadlines',
  description:
    'Track fresher-friendly MiM, MS Finance, MS Analytics, MS Marketing, Deferred MBA, and Indian PGDM/PGP deadlines with live countdowns, scholarships, and Google Calendar sync.',
  manifest: `${basePath}/manifest.json`,
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Admissions',
  },
};

export const viewport: Viewport = {
  themeColor: '#2563eb',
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

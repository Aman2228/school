'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  GraduationCap,
  CalendarDays,
  GitCompare,
  Database,
  Settings,
  Moon,
  Sun,
  Cloud,
  HardDrive,
  LogOut,
  LogIn,
  Bell,
  Menu,
  X,
} from 'lucide-react';
import { useStore } from '@/lib/store';
import { Button, Input } from '@/components/ui/primitives';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/programs', label: 'Programs', icon: GraduationCap },
  { href: '/calendar', label: 'Calendar', icon: CalendarDays },
  { href: '/compare', label: 'Compare', icon: GitCompare },
  { href: '/admin', label: 'Data Admin', icon: Database },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { mode, isSupabaseReady, user, theme, setTheme, signInWithEmail, signUpWithEmail, signOut } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [notifPerm, setNotifPerm] = useState<string>('default');

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setNotifPerm(Notification.permission);
    }
  }, []);

  // Global keyboard shortcuts: '/' focuses search or navigates to /programs, 'n' opens /admin
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === '/') {
        const searchEl = document.getElementById('global-program-search') as HTMLInputElement | null;
        if (searchEl) {
          e.preventDefault();
          searchEl.focus();
        } else {
          e.preventDefault();
          router.push('/programs');
        }
      } else if (e.key === 'n') {
        e.preventDefault();
        router.push('/admin');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [router]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthBusy(true);
    setAuthError(null);
    const res = authTab === 'signin' ? await signInWithEmail(email, password) : await signUpWithEmail(email, password);
    setAuthBusy(false);
    if (res.error) {
      setAuthError(res.error);
    } else {
      setAuthModalOpen(false);
      setEmail('');
      setPassword('');
    }
  };

  const requestNotif = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    const perm = await Notification.requestPermission();
    setNotifPerm(perm);
  };

  const isActive = (href: string) => {
    const clean = pathname?.replace(/\/$/, '') || '/';
    if (href === '/') return clean === '/' || clean === '';
    return clean.startsWith(href);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-60 md:flex-col md:fixed md:inset-y-0 border-r bg-card/80 backdrop-blur">
        <div className="p-5 border-b flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-bold shadow-sm">
            AT
          </div>
          <div>
            <div className="text-sm font-bold leading-tight">Admissions Tracker</div>
            <div className="text-[11px] text-muted-foreground">2026–2027 Cycle</div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t space-y-2">
          <div className="rounded-lg border bg-muted/40 p-2.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-medium">
                {mode === 'supabase' ? (
                  <>
                    <Cloud className="h-3.5 w-3.5 text-emerald-500" />
                    Cloud Sync
                  </>
                ) : (
                  <>
                    <HardDrive className="h-3.5 w-3.5 text-amber-500" />
                    Local Preview
                  </>
                )}
              </span>
              {isSupabaseReady && (
                user ? (
                  <button
                    onClick={() => signOut()}
                    className="text-muted-foreground hover:text-foreground"
                    title="Sign out"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={() => setAuthModalOpen(true)}
                    className="text-primary hover:underline font-medium inline-flex items-center gap-1"
                  >
                    <LogIn className="h-3.5 w-3.5" /> Sign in
                  </button>
                )
              )}
            </div>
            <p className="text-[11px] text-muted-foreground mt-1 truncate">
              {user ? user.email : 'Saved in browser storage'}
            </p>
          </div>

          <div className="flex items-center justify-between gap-1.5">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle dark mode"
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </Button>
            {notifPerm === 'default' && (
              <Button variant="outline" size="icon" onClick={requestNotif} title="Enable deadline notifications">
                <Bell className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>
          <div className="text-[10px] text-muted-foreground text-center">
            Press <kbd className="px-1 py-0.5 rounded bg-muted border">/</kbd> search ·{' '}
            <kbd className="px-1 py-0.5 rounded bg-muted border">n</kbd> add
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden sticky top-0 z-30 border-b bg-card/95 backdrop-blur px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
            AT
          </div>
          <span className="font-bold text-sm">Admissions Tracker</span>
        </Link>
        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </header>

      {/* Mobile Slide-down Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b bg-card px-4 py-3 space-y-1 z-20">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium',
                  isActive(item.href) ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
          {isSupabaseReady && !user && (
            <Button
              variant="outline"
              size="sm"
              className="w-full mt-2"
              onClick={() => {
                setMobileMenuOpen(false);
                setAuthModalOpen(true);
              }}
            >
              <LogIn className="h-4 w-4" /> Sign in to Supabase Cloud
            </Button>
          )}
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 md:pl-60 pb-20 md:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">{children}</div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t bg-card/95 backdrop-blur grid grid-cols-5 h-14">
        {NAV_ITEMS.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium',
                active ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label.split(' ')[0]}</span>
            </Link>
          );
        })}
      </nav>

      {/* Supabase Auth Modal */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border rounded-xl shadow-xl w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                {authTab === 'signin' ? 'Sign in to Cloud Sync' : 'Create Private Account'}
              </h2>
              <button onClick={() => setAuthModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-xs text-muted-foreground">
              Your data is isolated with Supabase Row Level Security so only you can access it.
            </p>
            <div className="flex gap-2">
              <Button
                variant={authTab === 'signin' ? 'default' : 'outline'}
                size="sm"
                className="flex-1"
                onClick={() => setAuthTab('signin')}
              >
                Sign In
              </Button>
              <Button
                variant={authTab === 'signup' ? 'default' : 'outline'}
                size="sm"
                className="flex-1"
                onClick={() => setAuthTab('signup')}
              >
                Sign Up
              </Button>
            </div>
            <form onSubmit={handleAuthSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-medium block mb-1">Email</label>
                <Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div>
                <label className="text-xs font-medium block mb-1">Password</label>
                <Input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
              {authError && <p className="text-xs text-destructive">{authError}</p>}
              <Button type="submit" className="w-full" disabled={authBusy}>
                {authBusy ? 'Please wait...' : authTab === 'signin' ? 'Sign In' : 'Create Account'}
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

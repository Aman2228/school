'use client';

import React, { useState } from 'react';
import { CheckCircle2, Bell, Cloud, HardDrive } from 'lucide-react';
import { useStore, type ThemeMode } from '@/lib/store';
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Select, Switch } from '@/components/ui/primitives';

const COMMON_TIMEZONES = [
  'Asia/Kolkata',
  'Europe/Paris',
  'Europe/London',
  'America/New_York',
  'Asia/Singapore',
  'Australia/Melbourne',
  'Asia/Dubai',
  'UTC',
];

export default function SettingsPage() {
  const { settings, updateSettings, theme, setTheme, mode, isSupabaseReady, user } = useStore();
  const [timezone, setTimezone] = useState(settings.timezone || 'Asia/Kolkata');
  const [reminderDays, setReminderDays] = useState((settings.reminder_days || [30, 14, 7, 3, 1]).join(', '));
  const [email, setEmail] = useState(settings.email || '');
  const [digestEnabled, setDigestEnabled] = useState(settings.digest_enabled);
  const [saved, setSaved] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsedDays = reminderDays
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n) && n >= 0);

    await updateSettings({
      timezone,
      reminder_days: parsedDays.length ? parsedDays : [30, 14, 7, 3, 1],
      email: email.trim() || null,
      digest_enabled: digestEnabled,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const requestBrowserNotifications = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    await Notification.requestPermission();
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Configure timezone display, reminder offsets, 8:00 AM IST email digest, and appearance.
        </p>
      </div>

      {/* Storage Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {mode === 'supabase' ? (
              <Cloud className="h-4 w-4 text-emerald-500" />
            ) : (
              <HardDrive className="h-4 w-4 text-amber-500" />
            )}
            Storage Mode: {mode === 'supabase' ? 'Supabase Cloud Sync' : 'Local Preview Mode'}
          </CardTitle>
          <CardDescription>
            {mode === 'supabase'
              ? `Signed in as ${user?.email}. All edits sync privately via Supabase Row Level Security.`
              : isSupabaseReady
                ? 'Supabase keys are configured. Sign in from the sidebar to sync to your private database and enable daily email digests.'
                : 'Running in browser localStorage. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in GitHub Actions variables to enable Cloud Sync, Resend email digests, and live ICS feeds.'}
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Preferences Form */}
      <Card>
        <CardHeader>
          <CardTitle>Timezone & Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="text-xs font-medium block mb-1">Display Timezone</label>
              <Select value={timezone} onChange={(e) => setTimezone(e.target.value)}>
                {COMMON_TIMEZONES.map((tz) => (
                  <option key={tz} value={tz}>
                    {tz}
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <label className="text-xs font-medium block mb-1">
                Reminder Offsets (days before deadline, comma-separated)
              </label>
              <Input
                value={reminderDays}
                onChange={(e) => setReminderDays(e.target.value)}
                placeholder="30, 14, 7, 3, 1"
              />
            </div>

            <div>
              <label className="text-xs font-medium block mb-1">Daily Digest Email (8:00 AM IST via Resend)</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>

            <div className="flex items-center justify-between rounded-lg border p-3">
              <div>
                <div className="text-sm font-medium">Enable Daily Digest Email</div>
                <div className="text-xs text-muted-foreground">
                  Sends deadlines in next 14 days, closed yesterday, and unverified items.
                </div>
              </div>
              <Switch checked={digestEnabled} onCheckedChange={setDigestEnabled} />
            </div>

            <div className="flex items-center justify-between rounded-lg border p-3">
              <div>
                <div className="text-sm font-medium">Browser Notifications</div>
                <div className="text-xs text-muted-foreground">
                  Fires an alert on app load when a deadline matches your reminder offsets.
                </div>
              </div>
              <Button type="button" variant="outline" size="sm" onClick={requestBrowserNotifications}>
                <Bell className="h-3.5 w-3.5" /> Enable Alerts
              </Button>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-emerald-600 dark:text-emerald-400">
                {saved && (
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="h-4 w-4" /> Settings saved
                  </span>
                )}
              </span>
              <Button type="submit">Save Preferences</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Theme */}
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
        </CardHeader>
        <CardContent className="flex gap-2">
          {(['light', 'dark', 'system'] as ThemeMode[]).map((modeOpt) => (
            <Button
              key={modeOpt}
              variant={theme === modeOpt ? 'default' : 'outline'}
              onClick={() => setTheme(modeOpt)}
              className="capitalize"
            >
              {modeOpt}
            </Button>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

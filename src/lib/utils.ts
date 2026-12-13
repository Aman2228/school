import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

const CURRENCY_SYMBOLS: Record<string, string> = {
  EUR: '€',
  GBP: '£',
  USD: '$',
  INR: '₹',
  SGD: 'S$',
  AUD: 'A$',
  AED: 'AED ',
};

export function formatMoney(amount: number | null | undefined, currency?: string | null): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) return '—';
  const cur = (currency || 'USD').toUpperCase();
  const sym = CURRENCY_SYMBOLS[cur] ?? `${cur} `;
  if (cur === 'INR') {
    return `${sym}${amount.toLocaleString('en-IN')}`;
  }
  return `${sym}${amount.toLocaleString('en-US')}`;
}

export function getSchoolMonogram(name: string): string {
  const words = name
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 0 && !['of', 'the', 'and', 'for', 'in', 'de'].includes(w.toLowerCase()));
  if (words.length === 0) return 'SC';
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  if (words[0].length <= 4 && words[0] === words[0].toUpperCase()) return words[0].slice(0, 4);
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function escapeCsvCell(value: unknown): string {
  const str = value === null || value === undefined ? '' : String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function downloadTextFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

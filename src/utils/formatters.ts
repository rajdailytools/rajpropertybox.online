import { CURRENCIES, type CurrencyCode } from '../data/countries';

export type { CurrencyCode } from '../data/countries';

export function formatCurrency(
  amount: number,
  currency: CurrencyCode = 'INR',
  decimals?: number
): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const meta = CURRENCIES[currency] ?? CURRENCIES.USD;
  const digits = decimals ?? meta.decimals;
  try {
    return new Intl.NumberFormat(meta.locale, {
      style: 'currency',
      currency: meta.code,
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(safe);
  } catch {
    return `${meta.symbol}${safe.toFixed(digits)}`;
  }
}

export function formatNumber(
  value: number,
  decimals = 2,
  locale = 'en-US'
): string {
  const safe = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  }).format(safe);
}

export function formatPercent(value: number, decimals = 2): string {
  const safe = Number.isFinite(value) ? value : 0;
  return `${safe.toFixed(decimals)}%`;
}

export function parseSafeNumber(raw: string): number {
  if (!raw || raw.trim() === '') return 0;
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function clampNonNegative(raw: string): number {
  const parsed = Number.parseFloat(raw);
  if (!Number.isFinite(parsed) || parsed < 0) {
    return 0;
  }
  return parsed;
}

export function clampRange(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(Math.max(value, min), max);
}

export function computeMonthlyPayment(
  principal: number,
  annualRatePercent: number,
  totalMonths: number
): number {
  if (!Number.isFinite(principal) || principal <= 0 || !Number.isFinite(totalMonths) || totalMonths <= 0) {
    return 0;
  }
  const safeRate = Math.max(0, Number.isFinite(annualRatePercent) ? annualRatePercent : 0);
  const monthlyRate = safeRate / 12 / 100;
  if (monthlyRate === 0) {
    return principal / totalMonths;
  }
  const factor = Math.pow(1 + monthlyRate, totalMonths);
  return (principal * monthlyRate * factor) / (factor - 1);
}

export function hasNegativeInput(...values: string[]): boolean {
  return values.some((v) => {
    const n = Number.parseFloat(v);
    return Number.isFinite(n) && n < 0;
  });
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function downloadTextFile(
  filename: string,
  content: string,
  mimeType = 'text/plain;charset=utf-8'
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

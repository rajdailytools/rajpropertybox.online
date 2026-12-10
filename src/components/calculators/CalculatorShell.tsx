import { useState, type ReactNode } from 'react';
import { Check, Copy, Download, RotateCcw, AlertCircle } from 'lucide-react';
import { copyToClipboard, downloadTextFile } from '../../utils/formatters';

interface CalculatorShellProps {
  inputsPanel: ReactNode;
  resultsPanel: ReactNode;
  extraContent?: ReactNode;
  onReset: () => void;
  copySummaryText?: string;
  downloadFileName?: string;
  downloadContent?: string;
  downloadMimeType?: string;
  disclaimer?: string;
  validationError?: string | null;
}

export function CalculatorShell({
  inputsPanel,
  resultsPanel,
  extraContent,
  onReset,
  copySummaryText,
  downloadFileName,
  downloadContent,
  downloadMimeType = 'text/plain;charset=utf-8',
  disclaimer,
  validationError,
}: CalculatorShellProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!copySummaryText) return;
    const ok = await copyToClipboard(copySummaryText);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (!downloadFileName || !downloadContent) return;
    downloadTextFile(downloadFileName, downloadContent, downloadMimeType);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 shadow-[0_4px_20px_rgba(6,78,59,0.05)] overflow-hidden">
        {/* Toolbar row */}
        <div className="px-5 sm:px-7 py-4 border-b border-[#172D25]/8 dark:border-[#84A98C]/12 flex flex-wrap items-center justify-between gap-3 bg-[#F7F8F5]/70 dark:bg-[#12231D]">
          <span className="text-xs font-bold tracking-[0.06em] text-[#064E3B] dark:text-[#C5A059] uppercase">
            Interactive Calculator Workspace
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {copySummaryText && (
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-[#162B24] border border-[#172D25]/12 dark:border-[#84A98C]/20 text-[#172D25] dark:text-[#EEF3F0] hover:border-[#064E3B]/40 dark:hover:border-[#C5A059]/50 transition-colors whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#064E3B] dark:text-[#C5A059]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#064E3B] dark:text-[#C5A059]" />
                    Copy Result
                  </>
                )}
              </button>
            )}
            {downloadFileName && downloadContent && (
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-[#162B24] border border-[#172D25]/12 dark:border-[#84A98C]/20 text-[#172D25] dark:text-[#EEF3F0] hover:border-[#064E3B]/40 dark:hover:border-[#C5A059]/50 transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-[#064E3B] dark:text-[#C5A059]" />
                Download Report
              </button>
            )}
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-[#162B24] border border-[#172D25]/12 dark:border-[#84A98C]/20 text-[#526B61] dark:text-[#A8BEB5] hover:text-[#172D25] dark:hover:text-white hover:border-[#172D25]/30 transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        {validationError && (
          <div
            role="alert"
            className="mx-5 sm:mx-7 mt-5 px-4 py-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300/60 dark:border-amber-700/50 text-amber-900 dark:text-amber-200 text-sm flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Two-column calculator grid */}
        <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-7 space-y-5">{inputsPanel}</div>
          <div className="lg:col-span-5 space-y-4">{resultsPanel}</div>
        </div>

        {disclaimer && (
          <div className="px-5 sm:px-7 py-3.5 bg-[#F7F8F5] dark:bg-[#12231D] border-t border-[#172D25]/8 dark:border-[#84A98C]/12 text-xs leading-relaxed text-[#526B61] dark:text-[#9BB3A9]">
            {disclaimer}
          </div>
        )}
      </div>

      {extraContent}
    </div>
  );
}

interface FieldWrapperProps {
  id: string;
  label: string;
  hint?: string;
  children: ReactNode;
}

export function FieldWrapper({ id, label, hint, children }: FieldWrapperProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <label
          htmlFor={id}
          className="block text-sm font-semibold text-[#172D25] dark:text-[#EEF3F0]"
        >
          {label}
        </label>
        {hint && (
          <span className="text-xs text-[#647D73] dark:text-[#8CA39A]">{hint}</span>
        )}
      </div>
      {children}
    </div>
  );
}

export const INPUT_CLASS =
  'w-full rounded-xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/15 dark:border-[#84A98C]/22 px-3.5 py-2.5 text-sm font-numeric text-[#172D25] dark:text-[#F3F7F4] placeholder:text-[#7D948B] focus:outline-none focus:border-[#064E3B] dark:focus:border-[#C5A059] focus:ring-2 focus:ring-[#064E3B]/15 dark:focus:ring-[#C5A059]/20 transition-colors';

export const SELECT_CLASS =
  'w-full rounded-xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/15 dark:border-[#84A98C]/22 px-3.5 py-2.5 text-sm font-medium text-[#172D25] dark:text-[#F3F7F4] focus:outline-none focus:border-[#064E3B] dark:focus:border-[#C5A059] focus:ring-2 focus:ring-[#064E3B]/15 dark:focus:ring-[#C5A059]/20 transition-colors';

export function ResultCardPrimary({
  label,
  value,
  subtext,
}: {
  label: string;
  value: string;
  subtext?: string;
}) {
  return (
    <div className="rounded-2xl bg-[#064E3B] dark:bg-[#0B3C2E] p-5 text-white border border-[#C5A059]/25">
      <div className="text-xs font-semibold tracking-[0.05em] text-[#D9BA7C] uppercase mb-1.5">
        {label}
      </div>
      <div className="text-2xl sm:text-3xl font-bold font-numeric tracking-tight break-words">
        {value}
      </div>
      {subtext && (
        <div className="mt-2 text-xs text-emerald-100/85 leading-relaxed">{subtext}</div>
      )}
    </div>
  );
}

export function ResultMetricRow({
  label,
  value,
  emphasize = false,
}: {
  label: string;
  value: string;
  emphasize?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5 border-b last:border-b-0 border-[#172D25]/8 dark:border-[#84A98C]/12">
      <span className="text-sm text-[#4F685E] dark:text-[#A4B9B0]">{label}</span>
      <span
        className={`text-sm font-numeric text-right ${
          emphasize
            ? 'font-bold text-[#064E3B] dark:text-[#D9BA7C]'
            : 'font-semibold text-[#172D25] dark:text-[#F3F7F4]'
        }`}
      >
        {value}
      </span>
    </div>
  );
}

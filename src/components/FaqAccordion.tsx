import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
  title?: string;
}

export function FaqAccordion({ items, title }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {title && (
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#071B3D] dark:text-white">
          {title}
        </h2>
      )}
      <div className="divide-y divide-slate-200/80 dark:divide-[#00B8FF]/20 rounded-3xl rpb-glass border border-slate-200/80 dark:border-[#00B8FF]/25 overflow-hidden">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.question}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#00B8FF]/[0.05] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#00B8FF]"
              >
                <span className="text-[15px] font-bold text-[#071B3D] dark:text-white">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#0284C7] dark:text-[#FFD000] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="px-5 sm:px-6 pb-5 pt-0.5 text-sm leading-relaxed text-slate-600 dark:text-slate-200">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

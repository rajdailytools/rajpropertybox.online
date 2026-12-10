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
    <div className="space-y-3">
      {title && (
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#172D25] dark:text-[#F3F7F4] mb-4">
          {title}
        </h2>
      )}
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className="rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 overflow-hidden transition-colors"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-[15px] sm:text-base font-semibold text-[#172D25] dark:text-[#EEF3F0] hover:bg-[#064E3B]/[0.03] dark:hover:bg-white/[0.03] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B] dark:focus-visible:ring-[#C5A059]"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-[#064E3B] dark:text-[#C5A059] transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pt-1 text-sm sm:text-[15px] leading-relaxed text-[#455E54] dark:text-[#B9CCC4] border-t border-[#172D25]/6 dark:border-[#84A98C]/10">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

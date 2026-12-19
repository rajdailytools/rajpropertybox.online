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
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1E293B] dark:text-[#F8FAFC]">
          {title}
        </h2>
      )}
      <div className="divide-y divide-[#1E293B]/10 dark:divide-[#60A5FA]/15 rounded-2xl bg-white dark:bg-[#111C31] border border-[#1E293B]/10 dark:border-[#60A5FA]/15 overflow-hidden">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.question}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#1E3A8A]/[0.03] dark:hover:bg-white/[0.03] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E3A8A] dark:focus-visible:ring-[#60A5FA]"
              >
                <span className="text-[15px] font-semibold text-[#1E293B] dark:text-[#F1F5F9]">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#1E3A8A] dark:text-[#60A5FA] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="px-5 sm:px-6 pb-5 pt-0.5 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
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

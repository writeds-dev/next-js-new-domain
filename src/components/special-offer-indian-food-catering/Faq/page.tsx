"use client";
import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export interface AccordionItem {
  question: string;
  answer: string;
}

export interface FaqProps {
  title?: string;
  subtitle?: string;
  items: AccordionItem[];
}

function FaqCard({
  item,
  index,
  expanded,
  onToggle,
}: {
  item: AccordionItem;
  index: number;
  expanded: number | null;
  onToggle: (i: number) => void;
}) {
  const isOpen = expanded === index;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white transition-all hover:shadow-sm">
      <button
        onClick={() => onToggle(index)}
        className="flex w-full items-center justify-between gap-4 p-6 text-left"
        aria-expanded={isOpen}
      >
        <div className="flex items-start gap-4">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sm font-semibold text-slate-600">
            {index + 1}
          </span>
          <h3 className="text-base font-semibold text-slate-900 leading-snug">
            {item.question}
          </h3>
        </div>
        <ChevronDown
          size={20}
          className={`shrink-0 text-slate-400 transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      <div
        className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden px-6 pb-6">
          <p className="text-sm leading-relaxed text-slate-600">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Faq({
  title = "Frequently Asked Questions",
  subtitle = "Everything you need to know before getting started",
  items,
}: FaqProps) {
  const [expanded, setExpanded] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setExpanded(expanded === index ? null : index);
  };

  return (
    <section className="py-20 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-1.5 text-sm font-medium text-slate-700">
            <HelpCircle size={16} />
            FAQs
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            {title}
          </h2>
          <p className="mt-3 text-base text-slate-600">{subtitle}</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <FaqCard
              key={index}
              item={item}
              index={index}
              expanded={expanded}
              onToggle={handleToggle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

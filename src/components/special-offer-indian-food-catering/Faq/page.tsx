"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface AccordionItem {
  question: string;
  answer: string;
}

export interface FaqProps {
  title?: string;
  subtitle?: string;
  items?: AccordionItem[];
}

function FaqItem({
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
    <div
      className={`border rounded-xl transition-all duration-200 ${
        isOpen
          ? "border-red-600 bg-white shadow-sm"
          : "border-gray-200 bg-white hover:border-gray-300"
      }`}
    >
      <button
        onClick={() => onToggle(index)}
        className="flex w-full items-center justify-between gap-4 p-5 text-left focus:outline-none"
        aria-expanded={isOpen}
      >
        <span
          className={`text-base sm:text-lg font-semibold transition-colors ${
            isOpen ? "text-gray-900" : "text-gray-700"
          }`}
        >
          {item.question}
        </span>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
            isOpen
              ? "bg-red-600 border-red-600 text-white -rotate-180"
              : "bg-transparent border-gray-200 text-gray-400 rotate-0"
          }`}
        >
          <ChevronDown className="h-5 w-5" />
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5 pt-0">
            <p className="text-base leading-relaxed text-gray-600">
              {item.answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Faq({
  title = "Frequently Asked Questions",
  subtitle = "Everything you need to know about our services.",
  items,
}: FaqProps) {
  const [expanded, setExpanded] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setExpanded(expanded === index ? null : index);
  };

  const sampleItems = items || [
    {
      question: "What areas do you serve?",
      answer:
        "We provide catering services throughout Florida including Orlando, Tampa, Miami, and Jacksonville, as well as major cities across the United States including Dallas and Chicago.",
    },
    {
      question: "What types of events do you cater?",
      answer:
        "We cater all types of events including weddings, corporate events, private parties, religious ceremonies, and community gatherings of all sizes.",
    },
    {
      question: "Can you accommodate dietary restrictions?",
      answer:
        "Yes! We offer vegetarian, vegan, Jain, Halal, gluten-free, and other dietary accommodations. Our team works with you to create a customized menu.",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {sampleItems.map((item, index) => (
            <FaqItem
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
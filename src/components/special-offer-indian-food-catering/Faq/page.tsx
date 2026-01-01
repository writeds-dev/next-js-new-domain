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
    <div 
      className={`group mb-3 sm:mb-4 overflow-hidden rounded-xl sm:rounded-2xl border transition-all duration-300 ${
        isOpen 
        ? "border-red-200 bg-white shadow-xl shadow-red-50" 
        : "border-slate-200 bg-white hover:border-red-100 hover:shadow-md"
      }`}
    >
      <button
        onClick={() => onToggle(index)}
        className="flex w-full items-center justify-between gap-3 sm:gap-4 p-4 sm:p-5 md:p-6 text-left cursor-pointer"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
          <span className={`flex h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold transition-colors ${
            isOpen ? "bg-red-700 text-white" : "bg-slate-50 text-slate-500 group-hover:bg-red-50 group-hover:text-red-600"
          }`}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className={`text-sm sm:text-base md:text-lg font-bold transition-colors leading-tight ${
            isOpen ? "text-slate-900" : "text-slate-700 group-hover:text-red-700"
          }`}>
            {item.question}
          </h3>
        </div>
        <div className={`flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border transition-all flex-shrink-0 ${
          isOpen ? "bg-red-700 border-red-700 text-white rotate-180" : "border-slate-200 text-slate-400 rotate-0"
        }`}>
          <ChevronDown className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
        </div>
      </button>

      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden px-4 sm:px-5 md:px-6 pb-4 sm:pb-5 md:pb-6 pt-0 ml-11 sm:ml-13 md:ml-14">
          <p className="text-sm sm:text-base leading-relaxed text-slate-600">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Faq({
  title = "Got Questions?",
  subtitle = "Everything you need to know about our nationwide Indian catering services.",
  items,
}: FaqProps) {
  const [expanded, setExpanded] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setExpanded(expanded === index ? null : index);
  };

  // Sample data for demo
  const sampleItems = items || [
    {
      question: "What areas do you serve?",
      answer: "We provide catering services throughout Florida including Orlando, Tampa, Miami, and Jacksonville, as well as major cities across the United States including Dallas and Chicago."
    },
    {
      question: "What types of events do you cater?",
      answer: "We cater all types of events including weddings, corporate events, private parties, religious ceremonies, and community gatherings of all sizes."
    },
    {
      question: "Can you accommodate dietary restrictions?",
      answer: "Yes! We offer vegetarian, vegan, Jain, Halal, gluten-free, and other dietary accommodations. Our team works with you to create a customized menu."
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row gap-8 sm:gap-10 md:gap-12 lg:gap-16">
          
          {/* Left Side: Static Content */}
          <div className="lg:w-1/3">
            <div className="lg:sticky lg:top-24">
              <div className="mb-3 sm:mb-4 inline-flex items-center gap-2 rounded-full bg-red-50 px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold text-red-700">
                <HelpCircle className="w-4 h-4" />
                Support Center
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 leading-tight">
                {title}
              </h2>
              <p className="mt-4 sm:mt-5 md:mt-6 text-base sm:text-lg text-slate-600 leading-relaxed">
                {subtitle}
              </p>
            </div>
          </div>

          {/* Right Side: Accordion Items */}
          <div className="lg:w-2/3">
            <div className="max-w-3xl">
              {sampleItems.map((item, index) => (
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

        </div>
      </div>
    </section>
  );
}
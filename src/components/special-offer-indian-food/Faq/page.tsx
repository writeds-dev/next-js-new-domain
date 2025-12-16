"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronDown, X } from "lucide-react";
import Form from "@/shared/form"; 

export interface AccordionItem {
  question: string;
  answer: string;
  cta?: {
    label: string;
    href: string;
  };
}

export interface FaqProps {
  title?: string;
  items: AccordionItem[];
}

/* ---------------- Accordion Card ---------------- */
const CustomAccordionItem = ({
  item,
  index,
  expanded,
  onChange,
}: {
  item: AccordionItem;
  index: number;
  expanded: number | false;
  onChange: (panel: number) => () => void;
}) => {
  const isOpen = expanded === index;

  return (
    <div
      className={`rounded-2xl border transition-all duration-300
        ${
          isOpen
            ? "border-red-300 bg-red-50 shadow-xl"
            : "border-gray-200 bg-white hover:shadow-md"
        }`}
    >
      <button
        onClick={onChange(index)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between px-6 py-5 text-left"
      >
        <h3
          className={`text-lg font-semibold ${
            isOpen ? "text-red-800" : "text-black"
          }`}
        >
          {item.question}
        </h3>

        <ChevronDown
          className={`h-5 w-5 transition-transform duration-300 ${
            isOpen ? "rotate-180 text-red-700" : "text-gray-400"
          }`}
        />
      </button>

      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out
          ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="px-6 pb-6 text-gray-700">
          <p className="mb-4">{item.answer}</p>

          {item.cta && (
            <Link
              href={item.cta.href}
              className="inline-flex rounded-full bg-red-800 px-5 py-2 text-sm font-semibold text-white hover:bg-red-900 transition"
            >
              {item.cta.label}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

/* ---------------- Main FAQ ---------------- */
export default function Faq({
  title = "Frequently Asked Questions",
  items,
}: FaqProps) {
  const [expanded, setExpanded] = useState<number | false>(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleChange = (panel: number) => () => {
    setExpanded(expanded === panel ? false : panel);
  };

  return (
    <>
      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-14">
            <h2 className="text-4xl font-extrabold text-black uppercase tracking-wide">
              {title}
            </h2>
            <div className="mt-3 mx-auto h-1 w-20 bg-red-800 rounded-full" />
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {items.map((item, index) => (
              <CustomAccordionItem
                key={index}
                index={index}
                item={item}
                expanded={expanded}
                onChange={handleChange}
              />
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <p className="text-lg text-gray-600 mb-5">
              Still have questions? Our catering experts are here to help.
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center rounded-full bg-red-800 px-8 py-4 text-white font-semibold hover:bg-red-900 transition shadow-lg cursor-pointer"
            >
              Contact Us Today
            </button>
          </div>
        </div>
      </section>

      {/* ---------------- Modal ---------------- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setIsModalOpen(false)}
          />

          {/* Modal Content */}
          <div className="relative z-10 w-full max-w-2xl mx-4 rounded-2xl bg-white p-8 shadow-2xl animate-fadeIn">
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black"
            >
              <X size={25} className="bg-red-800 p- w-3 h-3 text-white rounded-full" />
            </button>

            {/* Form */}
            <Form/>
          </div>
        </div>
      )}
    </>
  );
}

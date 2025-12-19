"use client";
import React, { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}
interface FAQExpressProps {
  items: FAQItem[];
}

const FAQExpress: React.FC<FAQExpressProps> = ({ items }) => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  if (!items || items.length === 0) return null;

  return (
    <div className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
               <span className="w-8 h-[2px] bg-red-800"></span>
               <span className="text-red-800 font-bold text-xs uppercase tracking-[0.2em]">Investor FAQ</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-semibold text-gray-900 leading-tight">
              HAVE <span className="text-red-800">QUESTIONS?</span><br />
              WE HAVE ANSWERS.
            </h2>
          </div>
          <p className="text-gray-500 text-sm md:text-base md:max-w-xs border-l-2 border-gray-100 pl-4">
            Everything you need to know about the Tray Order Catering in Eden Prairie.
          </p>
        </div>

        {/* FAQ Grid Layout - Mapping through props.items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((faq, index) => (
            <div
              key={index}
              className={`group transition-all duration-300 border-2 rounded-2xl p-6 cursor-pointer ${
                openFAQ === index 
                ? "border-red-800 bg-red-50/30" 
                : "border-gray-100 bg-white hover:border-gray-200"
              }`}
              onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
            >
              <div className="flex justify-between items-start gap-4">
                <div className="flex gap-4">
                  <HelpCircle className={`shrink-0 w-6 h-6 ${openFAQ === index ? "text-red-800" : "text-gray-300 group-hover:text-red-800 transition-colors"}`} />
                  <h3 className={`font text-lg leading-tight transition-colors ${openFAQ === index ? "text-red-800" : "text-gray-900"}`}>
                    {faq.question}
                  </h3>
                </div>
                <div className={`mt-1 shrink-0 transition-transform duration-300 ${openFAQ === index ? "rotate-180" : ""}`}>
                  {openFAQ === index ? (
                    <Minus className="text-red-800 w-5 h-5" />
                  ) : (
                    <Plus className="text-gray-400 w-5 h-5" />
                  )}
                </div>
              </div>

              {/* Expandable Content */}
              <div
                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                  openFAQ === index ? "max-h-40 opacity-100 mt-4" : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-gray-600 text-sm md:text-base leading-relaxed pl-10">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQExpress;
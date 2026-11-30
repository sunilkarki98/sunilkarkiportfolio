"use client";

import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqSectionProps = {
  faq: FaqItem[];
  heading?: string;
};

// Renders the same Q&A pairs that feed the FAQPage JSON-LD in [slug]/page.tsx.
// Keep answers in the DOM via CSS grid transition so structured data and HTML stay aligned.
export default function FaqSection({
  faq,
  heading = "Frequently asked questions",
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (!faq || faq.length === 0) return null;

  return (
    <section aria-labelledby="faq-heading" className="mt-12 border-t border-gray-200 pt-10">
      <h2 id="faq-heading" className="text-2xl font-semibold mb-6 text-black">
        {heading}
      </h2>
      <div className="space-y-3">
        {faq.map((item, i) => {
          const isOpen = openIndex === i;
          const panelId = `faq-answer-${i}`;

          return (
            <div
              key={i}
              className={`rounded-xl border transition-colors ${
                isOpen
                  ? "border-black bg-white shadow-sm"
                  : "border-gray-200 bg-white hover:border-gray-400"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="w-full cursor-pointer px-5 py-4 text-left font-semibold text-black flex items-center justify-between gap-4"
              >
                <span className="text-base sm:text-lg leading-snug">{item.question}</span>
                <FiChevronDown
                  className={`w-5 h-5 shrink-0 text-gray-700 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-black" : ""
                  }`}
                />
              </button>

              <div
                id={panelId}
                className={`grid transition-all duration-200 ease-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 pt-3 text-gray-700 text-base leading-relaxed border-t border-gray-100">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

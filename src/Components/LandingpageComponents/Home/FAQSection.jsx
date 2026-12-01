import { useState } from "react";
import { ChevronDown } from "lucide-react";
import FaqAnswer from "../../FaqAnswer.jsx";

const getFaqId = (faq, index) => faq.faq_id ?? faq.id ?? `faq-${index}`;

const FAQSection = ({ title = "Frequently Asked Questions", faqs = [] }) => {
  const items = faqs ?? [];
  const [openId, setOpenId] = useState(() =>
    items.length ? getFaqId(items[0], 0) : null,
  );

  const toggleFaq = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      aria-labelledby="faq-title"
      className="relative isolate w-full overflow-hidden bg-linear-to-br from-forest-green via-[#1d5033] to-parent-green px-5 py-12 sm:px-10 sm:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-28 h-80 w-80 rounded-full border-36 border-white/5"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center">
        <div className="flex flex-col items-center gap-3 pb-8 sm:pb-10">
          <span className="h-1 w-12 rounded-full bg-lime-green" />
          <h2
            id="faq-title"
            className="px-5 text-center font-[SuperJoyful] uppercase text-lg leading-tight text-beige sm:text-xl md:text-4xl"
          >
            {title}
          </h2>
          <span className="h-px w-24 bg-white/25" />
        </div>

        {items.length === 0 ? (
          <p className="text-center font-[Poppins] text-sm text-beige/75">
            No frequently asked questions yet.
          </p>
        ) : (
          <div className="flex w-full flex-col gap-3">
            {items.map((faq, index) => {
              const id = getFaqId(faq, index);
              const isOpen = openId === id;

              return (
                <div
                  key={id}
                  className={`overflow-hidden rounded-2xl border bg-bone/95 shadow-[0_8px_20px_rgba(0,0,0,0.18)] transition-colors ${
                    isOpen ? "border-lime-green" : "border-white/30 hover:border-white/60"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggleFaq(id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${id}`}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-[Poppins] text-sm text-parent-green transition-colors hover:bg-egg/70 sm:px-6 sm:text-base"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 text-parent-green transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </h3>

                  <div
                    id={`faq-answer-${id}`}
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-4 font-[Poppins] text-xs leading-relaxed text-parent-green/80 sm:px-6 sm:pb-5 sm:text-sm">
                        <FaqAnswer answer={faq.answer} />
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default FAQSection;

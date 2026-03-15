import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useResolvedVariant } from '../variantContext';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { siteContent, ui, styleVariant } = useResolvedVariant();
  const { faq: content } = siteContent;
  const { tw, preset } = ui;

  return (
    <section id="faq" className={preset.sectionLight}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={preset.sectionHeader}>
          <h2 className={preset.heading}>{content.heading}</h2>
          <p className="text-xl text-gray-600">{content.subheading}</p>
        </div>

        <div className="space-y-4">
          {content.items.map((item, i) => (
            <div key={i} className={`${styleVariant.cards.faq} overflow-hidden`}>
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-6 py-5 flex items-center justify-between text-left transition-colors hover:bg-[var(--theme-background)]"
              >
                <span className={`font-semibold ${tw.textDark} pr-4`}>{item.question}</span>
                <ChevronDown
                  className={`w-5 h-5 ${tw.textPrimary} flex-shrink-0 transition-transform ${openIndex === i ? 'rotate-180' : ''}`}
                />
              </button>
              <div className={`px-6 overflow-hidden transition-all ${openIndex === i ? 'max-h-96 pb-5' : 'max-h-0'}`}>
                <p className="text-gray-600">{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

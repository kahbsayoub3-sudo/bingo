import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'eligibility',
    question: 'Who is eligible for this offer?',
    answer:
      'Participants in the United States, United Kingdom, Canada, and Australia who complete the required steps and pass ID verification under Up Level Rewards program terms.',
  },
  {
    id: 'offer-count',
    question: 'How many deals do I need to complete?',
    answer:
      'You must complete 10 qualifying sponsored Deals across four levels through Up Level Rewards. Some Deals may require purchases or paid subscriptions.',
  },
  {
    id: 'offer-duration',
    question: 'How long do offers take?',
    answer:
      'Deals vary in time to complete. Depending on the partner offer you choose, some may require a brief sign-up, purchase, or trial period.',
  },
  {
    id: 'reward-delivery',
    question: 'When will I receive my reward?',
    answer:
      'After all 10 required Deals are verified as complete and your claim passes ID verification, your $100 Barnes & Noble reward is fulfilled according to program terms.',
  },
];

export function FaqCard() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      aria-labelledby="faq-heading"
      className="w-full rounded-[28px] bg-white px-6 py-7 sm:px-8 sm:py-8 shadow-[0_20px_50px_-22px_rgba(16,40,28,0.12),0_4px_14px_-8px_rgba(16,40,28,0.05)] ring-1 ring-[#e4dfd5]"
    >
      <div className="mb-3 flex items-center justify-between gap-4">
        <h2
          id="faq-heading"
          className="font-serif-editorial text-[22px] font-bold tracking-tight text-[#16201a]"
        >
          Common Questions
        </h2>
        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-brass-400/50 to-transparent" />
      </div>

      <div className="divide-y divide-[#ebe6dc]">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => toggleItem(item.id)}
                className="flex w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-medium text-[#1b2820] transition-colors duration-150 hover:text-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-lg cursor-pointer"
              >
                <span>{item.question}</span>
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                    isOpen
                      ? 'border-brass-400/50 bg-brand-50 text-brand-500'
                      : 'border-[#e6e0d5] bg-[#faf8f4] text-[#5e6e64]'
                  }`}
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ease-out ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </span>
              </button>

              <div
                id={`faq-panel-${item.id}`}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pb-4 pr-8 text-[14px] leading-relaxed text-[#526058]">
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

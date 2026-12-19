import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

// Edit all offer details in this single config object.
export const OFFER_CONFIG = {
  logoImage: '', // Optional path to a custom logo PNG/SVG (e.g. "/assets/bn-logo.png")
  rewardAmount: '$100',
  towardsText: 'Towards Barnes & Noble',
  eligibleRegions: 'United States · United Kingdom · Canada · Australia',
  claimUrl: 'https://linkthem.net/?offer_id=6093&aff_id=188504',
  sponsoredByNote:
    'This site is not affiliated with, endorsed by, or sponsored by Barnes & Noble. Program fulfillment is administered by Up Level Rewards.',
};

const OFFER_STEPS = [
  'Click the Button Below',
  'Enter Email and Basic Info',
  'Complete 10 Qualifying Deals',
  'Pass ID Verification & Claim Reward',
];

function BarnesNobleGiftCard() {
  return (
    <div
      aria-label="Barnes & Noble $100 Gift Card"
      className="gift-card-surface relative flex h-44 w-full max-w-[292px] flex-col justify-between overflow-hidden rounded-[18px] p-5 text-white shadow-[0_18px_38px_-14px_rgba(16,40,28,0.52),0_4px_12px_-4px_rgba(16,40,28,0.28)] ring-1 ring-inset ring-brass-300/35 transition-transform duration-300 ease-out hover:-translate-y-0.5"
    >
      {/* Inner hairline brass frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[9px] rounded-[11px] border border-brass-300/25"
      />

      {/* Top row: book crest + quiet edition mark */}
      <div className="relative z-10 flex items-start justify-between px-1 pt-0.5">
        <svg
          viewBox="0 0 40 28"
          fill="none"
          aria-hidden="true"
          className="h-6 w-9 text-brass-300"
        >
          <path
            d="M20 7.5C15.8 4.4 9.6 3.9 4 5.1V23.2C9.6 21.8 15.8 22.3 20 25.4C24.2 22.3 30.4 21.8 36 23.2V5.1C30.4 3.9 24.2 4.4 20 7.5Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 7.5V25.4"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>

        <span className="text-[10px] font-medium tracking-[0.18em] text-[#dcebe2]/90">
          Gift Card
        </span>
      </div>

      {/* Center wordmark */}
      <div className="relative z-10 text-center">
        <div className="font-serif-editorial text-[21px] sm:text-[22px] font-bold tracking-[0.05em] leading-none text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.28)]">
          BARNES <span className="italic font-semibold text-brass-300">&amp;</span> NOBLE
        </div>
        <div className="mt-2 flex items-center justify-center gap-2">
          <span aria-hidden="true" className="h-px w-6 bg-brass-300/40" />
          <span className="text-[9.5px] font-medium tracking-[0.2em] text-[#d3e4da]">
            Books &amp; More
          </span>
          <span aria-hidden="true" className="h-px w-6 bg-brass-300/40" />
        </div>
      </div>

      {/* Bottom row: label + embossed amount */}
      <div className="relative z-10 flex items-end justify-between px-1 pb-0.5">
        <span className="text-[10px] font-medium tracking-[0.14em] text-[#cfe0d6]">
          Digital Reward
        </span>
        <span className="font-serif-editorial text-[22px] font-bold leading-none text-brass-300 tabular-nums drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
          {OFFER_CONFIG.rewardAmount}
        </span>
      </div>
    </div>
  );
}

export function OfferCard() {
  const [logoFailed, setLogoFailed] = useState(false);
  const showLogoImage = Boolean(OFFER_CONFIG.logoImage) && !logoFailed;

  return (
    <section
      aria-label="Barnes and Noble $100 Reward Offer"
      className="relative w-full overflow-hidden rounded-[28px] bg-white px-6 pt-8 pb-7 sm:px-8 sm:pt-9 sm:pb-8 shadow-[0_24px_60px_-20px_rgba(16,40,28,0.14),0_6px_18px_-8px_rgba(16,40,28,0.06)] ring-1 ring-[#e4dfd5]"
    >
      {/* Subtle top brass hairline accent */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-brand-700 via-brass-400 to-brand-700"
      />

      {/* Gift card visual / custom logo slot (176px / h-44 tall, centered) */}
      <div className="flex h-44 w-full items-center justify-center">
        {showLogoImage ? (
          <img
            src={OFFER_CONFIG.logoImage}
            alt={OFFER_CONFIG.towardsText}
            referrerPolicy="no-referrer"
            onError={() => setLogoFailed(true)}
            className="h-44 w-auto max-w-full object-contain mx-auto"
          />
        ) : (
          <BarnesNobleGiftCard />
        )}
      </div>

      {/* Ornamental hairline divider */}
      <div className="my-6 flex items-center justify-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-brass-400/55" />
        <span className="h-1.5 w-1.5 rotate-45 bg-brass-500/80" />
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-brass-400/55" />
      </div>

      {/* Reward amount, towards label, and eligible regions */}
      <div className="text-center">
        <div className="font-serif-editorial inline-block bg-gradient-to-b from-brand-500 to-brand-800 bg-clip-text text-[64px] sm:text-[68px] font-bold leading-none tracking-tight text-transparent tabular-nums animate-breathe">
          {OFFER_CONFIG.rewardAmount}
        </div>
        <p className="mt-2.5 text-[18px] font-semibold tracking-tight text-[#16201a] text-balance">
          {OFFER_CONFIG.towardsText}
        </p>
        <p className="mt-1.5 text-[12px] font-medium text-[#607067]">
          {OFFER_CONFIG.eligibleRegions}
        </p>
      </div>

      {/* Warm ivory numbered steps tray */}
      <ol className="mt-6 rounded-2xl border border-[#e6e0d5] bg-[#faf8f4] px-4 sm:px-5 py-1 divide-y divide-[#e9e3d8]">
        {OFFER_STEPS.map((step, index) => (
          <li
            key={step}
            className="flex items-center gap-3.5 py-3.5 text-[14.5px] font-medium text-[#1f2d25]"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-500 text-[13px] font-bold text-white ring-2 ring-brass-300/45 shadow-sm tabular-nums">
              {index + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      {/* Primary Claim Now link */}
      <a
        href={OFFER_CONFIG.claimUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-6 flex h-14 w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-b from-[#255d41] via-brand-500 to-brand-700 px-6 text-[15.5px] font-semibold tracking-[0.01em] text-white shadow-[0_12px_28px_-10px_rgba(24,62,43,0.65)] ring-1 ring-inset ring-white/15 transition-all duration-200 hover:-translate-y-0.5 hover:from-[#2b694a] hover:to-brand-600 hover:shadow-[0_16px_32px_-10px_rgba(24,62,43,0.75)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 whitespace-nowrap"
      >
        <span>Claim Now</span>
        <ArrowRight className="h-5 w-5 text-brass-300 transition-transform duration-200 group-hover:translate-x-1" />
      </a>

      {/* Quiet terms disclosure */}
      <p className="mt-4 text-center text-[11.5px] leading-relaxed text-[#6b7670]">
        Some Deals may require purchases or paid subscriptions. By continuing you accept the Terms &amp; Privacy.
      </p>
    </section>
  );
}

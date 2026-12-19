import { OfferCard, OFFER_CONFIG } from './components/OfferCard';
import { FaqCard } from './components/FaqCard';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-bookshop-paper px-4 py-10 sm:py-16 flex flex-col items-center">
      <main className="w-full max-w-[456px] flex flex-col gap-6">
        <OfferCard />
        <FaqCard />
        <footer className="px-3 pt-1 pb-4 text-center text-[11.5px] leading-relaxed text-[#6b7670]">
          {OFFER_CONFIG.sponsoredByNote}
        </footer>
      </main>
    </div>
  );
}

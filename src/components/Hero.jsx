import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button.jsx';

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-[80vh] md:h-screen text-white overflow-hidden">
      <div className="absolute inset-0 z-0 overflow-hidden bg-black">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/hero/survive.png"
          aria-label={t('hero.backgroundAlt')}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/Videos/survive.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 z-20 bg-gradient-to-b from-black/35 via-black/10 to-black/35 hero-shadow" />
      </div>
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-end gap-4 px-4 pb-10 md:pb-16">
        <div className="flex w-full max-w-3xl flex-col items-center gap-4 rounded-2xl border border-yellow-500/50 bg-black/75 p-4 text-center shadow-[0_12px_28px_rgba(0,0,0,0.55)] backdrop-blur-sm sm:flex-row sm:gap-5 sm:p-5 sm:text-left md:p-6">
          <img
            src="/hero/b2friday.jpeg"
            alt="Black Friday in the jungle"
            className="hidden h-24 w-36 shrink-0 rounded-lg object-cover sm:block md:h-28 md:w-44"
          />
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-yellow-400 md:text-sm">
              Black Friday is live
            </p>
            <p className="mt-1 text-lg font-bold leading-tight md:text-2xl">
              Up to 40% off Elite gloves
            </p>
            <p className="mt-1 text-sm text-gray-200 md:text-base">
              Kids £29.99 &bull; Adults £32.39 &bull; Discount applied automatically in your basket. Ends Fri 4 Dec.
            </p>
          </div>
        </div>
        <Button
          asChild
          size="lg"
          className="neon-glow rounded-full bg-gradient-to-r from-yellow-300 via-amber-300 to-yellow-500 text-black font-semibold uppercase tracking-[0.24em] shadow-[0_12px_28px_rgba(234,179,8,0.35)] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_rgba(234,179,8,0.45)]"
        >
          <Link to="/collections/luvas">Shop Elite Gloves</Link>
        </Button>
      </div>
    </section>
  );
};

export default Hero;

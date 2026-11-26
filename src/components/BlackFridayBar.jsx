import React from 'react';
import { Link } from 'react-router-dom';

const BlackFridayBar = () => (
  <Link
    to="/collections/luvas"
    className="fixed top-0 left-0 right-0 z-50 flex h-9 items-center justify-center bg-black px-3 text-center text-[11px] font-bold uppercase tracking-[0.14em] text-yellow-400 hover:bg-yellow-400 hover:text-black transition-colors sm:text-xs md:text-sm"
  >
    <span>
      Black Friday — Up to 40% off Elite gloves • Kids £29.99 • Adults £32.39
      <span className="hidden md:inline"> • Ends Fri 4 Dec • Discount applied automatically in your basket</span>
    </span>
  </Link>
);

export default BlackFridayBar;

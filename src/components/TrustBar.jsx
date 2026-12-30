import React from 'react';
const items=[
 '★★★★★ Trustpilot 4.9/5 · 85 reviews',
 'Google Merchant Center: Great — Top Quality Store (Dec 2026)',
 'Manchester shop · Worldwide shipping',
 'Sizes 4–6 £49.99 · Adults 7–11 £53.99',
];
export default function TrustBar(){return <section aria-label="Trust and pricing" className="bg-yellow-400 text-black"><div className="container mx-auto px-4 py-3 flex flex-wrap justify-center gap-x-6 gap-y-1 text-center text-sm font-bold">{items.map(x=><span key={x}>{x}</span>)}</div></section>}

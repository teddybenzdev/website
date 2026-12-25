import React from 'react';

const checks = [
  ['Road access', 'Is there a legal way in? A gravel road that everyone uses doesn’t settle it.'],
  ['Water and sewer', 'Is it at the street, or does the lot need a well and septic?'],
  ['Flood, wetlands and slope', 'Ten acres on paper can be a lot less once you take these out.'],
  ['What a finished home sells for', 'I start there, take off the cost to build and sell it, and take off my profit. What’s left is what I can pay for the lot.']
];

export default function HowIDecide() {
  return (
    <section className="px-6 pb-16 max-w-7xl mx-auto">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-sans font-bold text-3xl md:text-4xl mb-4">What I check before I give a number</h2>
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 mt-8">
          {checks.map(([title, text]) => (
            <div key={title}>
              <dt className="font-sans font-bold text-lg">{title}</dt>
              <dd className="font-sans text-base text-dark/80 leading-relaxed mt-1">{text}</dd>
            </div>
          ))}
        </dl>
        <p className="font-sans text-base text-dark/80 leading-relaxed mt-8">
          That usually puts my cash offer below what you might get by listing the land and waiting.
          If you have time and want the highest price, talk to a local agent first.
        </p>
      </div>
    </section>
  );
}

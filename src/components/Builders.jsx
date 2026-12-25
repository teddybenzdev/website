import React from 'react';
import ActionLink from './ActionLink';
import { BUILDER_EMAIL_HREF, EMAIL } from '../links';

export default function Builders() {
  return (
    <section id="builders" className="px-6 pb-16 max-w-7xl mx-auto">
      <div className="border-2 border-primary/20 rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <h2 className="font-sans font-bold text-3xl md:text-4xl mb-4">Building homes and need lots?</h2>
          {/* TEDDY: confirm you want builder enquiries now. */}
          <p className="font-sans text-base text-dark/80 leading-relaxed">
            I don&rsquo;t build on every lot I buy. Tell me which counties you build in, the lot size you need,
            whether you&rsquo;ll take well and septic, and what you pay for a lot that&rsquo;s ready to go.
            Then I know what to send you.
          </p>
          <p className="font-sans text-base text-dark/80 mt-4">{EMAIL}</p>
        </div>
        <ActionLink href={BUILDER_EMAIL_HREF} tone="outline" className="flex-shrink-0">Email what you need</ActionLink>
      </div>
    </section>
  );
}

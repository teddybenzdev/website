import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import ActionLink from './ActionLink';
import { PHONE_HREF, PHONE_LABEL, SELL_URL, SMS_HREF } from '../links';

export default function Hero() {
  const container = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia(container);

    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.hero-element', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out'
      });
    });

    return () => media.revert();
  }, []);

  return (
    <section ref={container} className="relative w-full overflow-hidden bg-background">
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-32 pb-12 md:pt-40 md:pb-16 lg:pb-20 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">

        <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-6 w-full lg:w-1/2 lg:pl-12">
          <p className="hero-element font-data text-accent tracking-widest uppercase text-xs md:text-sm font-semibold">
            Teddy Benz &mdash; Lots of America
          </p>

          <h1 className="hero-element font-sans font-bold text-4xl sm:text-5xl md:text-6xl xl:text-7xl tracking-tighter leading-[1.05] text-dark">
            I buy land and put homes on it.
          </h1>

          {/* TEDDY: confirm the area. The old page also listed Georgia, Alabama and all of Tennessee. */}
          <p className="hero-element font-sans text-lg text-dark/80 leading-relaxed max-w-xl">
            Mostly in Upstate South Carolina, parts of North Carolina, and Hamilton County, Tennessee.
            If you own a lot there, or you&rsquo;re listing one, I want to see it.
          </p>

          <div className="hero-element w-full sm:w-auto flex flex-col sm:flex-row items-center gap-4 mt-2">
            <ActionLink href={SELL_URL} className="w-full sm:w-auto shadow-lg">Sell me your land</ActionLink>
            <ActionLink href="/agents.html" tone="outline" className="w-full sm:w-auto">I&rsquo;m an agent</ActionLink>
          </div>

          <p className="hero-element font-sans text-base text-dark/80">
            Or <a href={PHONE_HREF} className="font-semibold underline underline-offset-4">call {PHONE_LABEL}</a>
            {' '}or <a href={SMS_HREF} className="font-semibold underline underline-offset-4">send a text</a>.
          </p>
        </div>

        <div className="relative w-full max-w-[320px] lg:max-w-[360px] xl:max-w-[400px] mx-auto lg:mr-12 xl:mr-16 lg:mx-0 shadow-2xl rounded-[3rem] overflow-hidden border-2 border-primary/5 flex-shrink-0 aspect-[4/5]">
          <img
            src="/teddybenz-portrait.webp"
            alt="Teddy Benz, smiling, in a cowboy hat, glasses and a plaid shirt in front of a green field"
            width="800"
            height="1000"
            className="w-full h-full object-cover object-top grayscale-[15%] contrast-110"
          />
        </div>

      </div>
    </section>
  );
}

import React from 'react';
import { MARKET_STACK_URL, PHONE_HREF, PHONE_LABEL, SELL_URL } from '../links';

const socials = [
  ['Instagram', 'https://teddybe.nz/instagram'],
  ['LinkedIn', 'https://teddybe.nz/linkedin'],
  ['X', 'https://teddybe.nz/x']
];

export default function Footer() {
  return (
    <footer className="bg-dark text-background rounded-t-[4rem] px-6 py-16 md:py-20">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-8 font-sans">
        <div>
          <p className="font-bold text-3xl mb-2">Teddy Benz</p>
          <p className="font-drama italic text-xl text-background/80">Buying land. Putting homes on it.</p>
        </div>

        <p className="text-base text-background/80 max-w-xl leading-relaxed">
          Lots of America is my land company.{' '}
          <a href={SELL_URL} className="underline underline-offset-4 text-background">Tell us about your land</a> or call{' '}
          <a href={PHONE_HREF} className="underline underline-offset-4 text-background whitespace-nowrap">{PHONE_LABEL}</a>.
        </p>

        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2">
          {socials.map(([name, href]) => (
            <li key={name}>
              <a href={href} className="inline-block py-2 underline-offset-4 hover:underline">{name}</a>
            </li>
          ))}
        </ul>

        <p className="text-sm text-background/70">
          Need a website instead?{' '}
          <a href={MARKET_STACK_URL} className="underline underline-offset-4">That&rsquo;s my other company, Market Stack.</a>
        </p>

        <p className="text-sm text-background/70">&copy; {new Date().getFullYear()} Teddy Benz</p>
      </div>
    </footer>
  );
}

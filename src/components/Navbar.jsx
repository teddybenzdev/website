import React, { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import { PHONE_HREF, PHONE_LABEL } from '../links';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav
        aria-label="Main"
        className={`pointer-events-auto transition-all duration-500 flex items-center justify-between gap-3 px-4 sm:px-6 py-3 rounded-[2rem] w-full max-w-7xl text-dark border ${
          isScrolled
            ? 'bg-background/90 backdrop-blur-xl border-primary/20 shadow-md'
            : 'bg-transparent border-transparent'
        }`}
      >
        <a href="/" className="font-sans font-bold tracking-tight text-lg py-1">Teddy Benz</a>

        <div className="flex items-center gap-3 sm:gap-6 font-sans text-sm font-semibold">
          <a href="/agents.html" className="py-2 underline-offset-4 hover:underline">For agents</a>
          <a
            href={PHONE_HREF}
            aria-label={`Call ${PHONE_LABEL}`}
            className="bg-accent text-background px-4 py-3 rounded-full flex items-center gap-2"
          >
            <Phone size={16} aria-hidden="true" />
            <span className="hidden sm:inline">{PHONE_LABEL}</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

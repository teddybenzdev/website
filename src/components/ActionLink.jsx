import React from 'react';
import { ArrowRight } from 'lucide-react';

const tones = {
  accent: 'bg-accent text-background hover:shadow-accent/40',
  outline: 'border-2 border-current',
};

export default function ActionLink({ href, tone = 'accent', className = '', children }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center relative overflow-hidden group px-8 py-4 rounded-[2rem] font-sans font-bold tracking-wide hover:scale-[1.03] transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${tones[tone]} ${className}`}
    >
      {tone === 'accent' && (
        <span className="absolute inset-0 w-full h-full -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] bg-dark pointer-events-none rounded-[2rem]"></span>
      )}
      <span className="relative z-10 flex items-center gap-3">
        {children} <ArrowRight size={18} aria-hidden="true" className="group-hover:translate-x-1 transition-transform" />
      </span>
    </a>
  );
}

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Home, Map, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// TEDDY: confirm every number here. They are carried over from the previous home page.
const items = [
  {
    icon: Home,
    title: 'Lots to build on',
    text: 'One lot for one home. It works where a finished manufactured home sells for $200k or more, or a custom home sells for $500k to $900k.'
  },
  {
    icon: Map,
    title: 'Land to split',
    text: '10 acres or more, with at least 500 feet of road frontage, near public sewer or other utilities.'
  },
  {
    icon: MapPin,
    title: 'Where',
    text: 'Upstate South Carolina, parts of North Carolina, and Hamilton County, Tennessee.'
  }
];

const HouseDrawing = () => {
  const container = useRef(null);

  useEffect(() => {
    const media = gsap.matchMedia(container);

    // Without motion, show the finished drawing.
    media.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(".house-line", { strokeDashoffset: 0 });
      gsap.set(".blueprint-grid", { opacity: 0.2 });
    });

    media.add('(prefers-reduced-motion: no-preference)', () => {
      // Set initial states
      gsap.set(".house-line", { opacity: 0 });
      gsap.set(".house-fill", { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top 95%",
          end: "center 50%",
          scrub: 1.5,
        }
      });

      // Blueprint fade in
      tl.fromTo(".blueprint-grid",
        { opacity: 0 },
        { opacity: 0.2, duration: 1, ease: "none" }
      )
      // Path drawing
      .to(".house-line", {
        strokeDashoffset: 0,
        opacity: 1, // crossfade in just for safety
        duration: 4,
        stagger: 0.2,
        ease: "power1.inOut"
      }, "+=0.2")
      // Fills pop in
      .to(".house-fill", {
        opacity: 1,
        duration: 2,
        stagger: 0.1,
        ease: "none"
      }, "-=2")
      // Finishing touch
      .to(".blueprint-grid", {
        scale: 1.05,
        duration: 2,
        ease: "none"
      }, "<");

    });

    return () => media.revert();
  }, []);

  return (
    <div ref={container} className="relative w-full h-full min-h-[340px] bg-dark rounded-[2.5rem] overflow-hidden flex flex-col items-center justify-center p-8 border border-background/10 shadow-inner">

      {/* Blueprint Grid */}
      <div
        className="blueprint-grid absolute inset-0 opacity-0 pointer-events-none origin-bottom"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(204,88,51,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(204,88,51,0.1) 1px, transparent 1px)',
          backgroundSize: '1.5rem 1.5rem'
        }}
      ></div>

      <div className="relative z-10 w-full flex-grow flex items-center justify-center drop-shadow-[0_4px_25px_rgba(204,88,51,0.2)]">
        <svg aria-hidden="true" viewBox="0 0 100 100" className="w-full max-w-[280px] h-auto text-accent" stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">

          {/* Foundation */}
          <path className="house-line transition-opacity" style={{ strokeDasharray: 100, strokeDashoffset: 100 }} pathLength="100" d="M 10,85 L 90,85" />

          {/* Walls */}
          <path className="house-line transition-opacity" style={{ strokeDasharray: 100, strokeDashoffset: 100 }} pathLength="100" d="M 20,85 L 20,45 L 80,45 L 80,85" />

          {/* Main Roof */}
          <path className="house-line transition-opacity" style={{ strokeDasharray: 150, strokeDashoffset: 150 }} pathLength="150" d="M 10,48 L 50,15 L 90,48" />
          <path className="house-line transition-opacity" style={{ strokeDasharray: 150, strokeDashoffset: 150 }} pathLength="150" d="M 17,45 L 50,18 L 83,45" />

          {/* Chimney */}
          <path className="house-line transition-opacity" style={{ strokeDasharray: 100, strokeDashoffset: 100 }} pathLength="100" d="M 70,30 L 70,12 L 80,12 L 80,38" />
          <path className="house-line transition-opacity" style={{ strokeDasharray: 100, strokeDashoffset: 100 }} pathLength="100" d="M 68,12 L 82,12 M 72,12 L 72,5 M 78,12 L 78,5" />

          {/* Door */}
          <path className="house-line transition-opacity" style={{ strokeDasharray: 100, strokeDashoffset: 100 }} pathLength="100" d="M 40,85 L 40,60 L 60,60 L 60,85" />
          <path className="house-line transition-opacity" style={{ strokeDasharray: 100, strokeDashoffset: 100 }} pathLength="100" d="M 42,62 L 58,62 L 58,85 M 42,85 L 42,62" />

          {/* Door Knob */}
          <circle className="house-fill" cx="44" cy="74" r="1.5" fill="currentColor" stroke="none" />

          {/* Windows - Left */}
          <path className="house-line transition-opacity" style={{ strokeDasharray: 100, strokeDashoffset: 100 }} pathLength="100" d="M 24,68 L 36,68 L 36,52 L 24,52 Z" />
          <path className="house-line transition-opacity" style={{ strokeDasharray: 100, strokeDashoffset: 100 }} pathLength="100" d="M 30,52 L 30,68 M 24,60 L 36,60" />

          {/* Windows - Right */}
          <path className="house-line transition-opacity" style={{ strokeDasharray: 100, strokeDashoffset: 100 }} pathLength="100" d="M 64,68 L 76,68 L 76,52 L 64,52 Z" />
          <path className="house-line transition-opacity" style={{ strokeDasharray: 100, strokeDashoffset: 100 }} pathLength="100" d="M 70,52 L 70,68 M 64,60 L 76,60" />

          {/* Top Attic Window */}
          <circle className="house-line transition-opacity" style={{ strokeDasharray: 50, strokeDashoffset: 50 }} pathLength="50" cx="50" cy="36" r="5" />
          <path className="house-line transition-opacity" style={{ strokeDasharray: 50, strokeDashoffset: 50 }} pathLength="50" d="M 45,36 L 55,36 M 50,31 L 50,41" />

          {/* Fills fading in */}
          <rect className="house-fill" x="20" y="45" width="60" height="40" fill="currentColor" fillOpacity="0.03" stroke="none" />
          <polygon className="house-fill" points="10,48 50,15 90,48" fill="currentColor" fillOpacity="0.08" stroke="none" />
          <rect className="house-fill" x="70" y="12" width="10" height="18" fill="currentColor" fillOpacity="0.1" stroke="none" />
          <rect className="house-fill" x="40" y="60" width="20" height="25" fill="currentColor" fillOpacity="0.05" stroke="none" />

        </svg>
      </div>
    </div>
  );
};

export default function BuyBox() {
  return (
    <section id="buy-box" className="pt-4 pb-16 px-6 max-w-7xl mx-auto relative z-20">
      <div className="bg-primary text-background flex flex-col md:flex-row shadow-2xl overflow-hidden rounded-[2.5rem]">
        <div className="p-8 md:p-12 md:w-1/2 flex flex-col justify-center">
          <h2 className="font-sans font-bold text-3xl md:text-4xl mb-8">What I&rsquo;m looking for</h2>

          <ul className="flex flex-col gap-4">
            {items.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4 items-start bg-background/5 border border-background/10 rounded-2xl p-5">
                <div className="bg-background/10 p-3 rounded-xl"><Icon size={22} aria-hidden="true" /></div>
                <div>
                  <h3 className="font-sans font-bold text-lg tracking-wide">{title}</h3>
                  <p className="font-sans text-base text-background/90 leading-relaxed mt-1">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:w-1/2 relative">
          <HouseDrawing />
        </div>
      </div>
    </section>
  );
}

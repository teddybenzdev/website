import React from 'react';
import ActionLink from './components/ActionLink';
import BuyBox from './components/BuyBox';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import { AGENT_EMAIL_HREF, EMAIL, PHONE_HREF, PHONE_LABEL, SMS_HREF } from './links';

const details = [
  'The address or parcel number, and your asking price',
  'Water and sewer at the street, or well and septic',
  'Road frontage, and who maintains the road',
  'Any survey, perc test or soil report you already have',
  'Restrictions, especially on manufactured homes',
  'What the seller cares about most: price, speed or something else'
];

const answers = [
  ['Will you go around me to the seller?', 'No. If it’s listed, I talk to you.'],
  ['How do you get to your number?', 'I start with what a finished home on that lot would sell for. Then I take off the cost to build it, the cost to sell it and my profit. That often lands under asking. I’d rather tell you that now than waste your week.'],
  ['Are you the buyer?', 'Yes, through Lots of America. The plan is to buy the lot and put a home on it. If my plan for your lot is different, I’ll tell you before your seller signs anything.'],
  ['It didn’t sell, or the deal fell through. Still want it?', 'Yes, send it. The same goes for a lot you haven’t listed yet.']
];

export default function Agents() {
  return (
    <div className="min-h-screen bg-background text-dark relative">
      <Navbar />
      <main>
        <section className="px-6 pt-32 pb-16 md:pt-40 max-w-4xl mx-auto">
          <p className="font-data text-accent tracking-widest uppercase text-xs md:text-sm font-semibold mb-6">For real estate agents</p>
          <h1 className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl tracking-tighter leading-[1.05]">Got a lot listed? Send it over.</h1>
          <p className="font-sans text-lg text-dark/80 leading-relaxed mt-6 max-w-2xl">
            I&rsquo;m Teddy Benz. My company, Lots of America, buys lots and small acreage to put homes on.
            We buy mostly in Upstate South Carolina, parts of North Carolina, and Hamilton County, Tennessee.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <ActionLink href={SMS_HREF} className="shadow-lg">Text me the address</ActionLink>
            <ActionLink href={AGENT_EMAIL_HREF} tone="outline">Email the listing</ActionLink>
          </div>
          <p className="font-sans text-base text-dark/80 mt-6">
            Or call <a href={PHONE_HREF} className="font-semibold underline underline-offset-4">{PHONE_LABEL}</a>. The email is {EMAIL}.
          </p>
        </section>

        <BuyBox />

        <section className="px-6 pb-16 max-w-4xl mx-auto">
          <h2 className="font-sans font-bold text-3xl mb-6">What helps me answer you</h2>
          <ul className="list-disc pl-5 flex flex-col gap-3 font-sans text-base leading-relaxed">
            {details.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
          <p className="font-sans text-base leading-relaxed mt-6">Don&rsquo;t have all of it? Send the address anyway.</p>
        </section>

        {/* TEDDY: confirm each answer before this goes live. */}
        <section className="px-6 pb-16 max-w-4xl mx-auto">
          <h2 className="font-sans font-bold text-3xl mb-8">What agents ask</h2>
          <dl className="flex flex-col gap-8">
            {answers.map(([question, answer]) => (
              <div key={question}>
                <dt className="font-sans font-bold text-lg">{question}</dt>
                <dd className="font-sans text-base text-dark/80 leading-relaxed mt-1">{answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <Footer />
    </div>
  );
}

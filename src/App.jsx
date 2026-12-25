import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BuyBox from './components/BuyBox';
import HowIDecide from './components/HowIDecide';
import Builders from './components/Builders';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background text-dark relative">
      <Navbar />
      <main>
        <Hero />
        <BuyBox />
        <HowIDecide />
        <Builders />
      </main>
      <Footer />
    </div>
  );
}

export default App;

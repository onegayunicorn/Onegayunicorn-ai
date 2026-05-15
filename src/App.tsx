/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Gallery from './components/Gallery';
import Pricing from './components/Pricing';
import Integrations from './components/Integrations';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050508] text-slate-200">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Features />
      <Gallery />
      <Integrations />
      <Pricing />
      <Footer />
    </div>
  );
}

import React, { useEffect } from 'react';
import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { Collections } from '@/components/sections/Collections';
import { Offers } from '@/components/sections/Offers';
import { Products } from '@/components/sections/Products';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { SafetyFirst } from '@/components/sections/SafetyFirst';
import { Testimonials } from '@/components/sections/Testimonials';
import { Gallery } from '@/components/sections/Gallery';
import { FAQ } from '@/components/sections/FAQ';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';
import { FloatingActions } from '@/components/sections/FloatingActions';

export default function Home() {
  // Enforce dark mode default locally on load just to be safe
  useEffect(() => {
    if (!document.documentElement.classList.contains('dark') && !document.documentElement.classList.contains('light')) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <Collections />
        <Offers />
        <Products />
        <WhyChooseUs />
        <SafetyFirst />
        <Testimonials />
        <Gallery />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { Reveal } from '@/components/ui/reveal';
import { Button } from '@/components/ui/button';
import { Gift, Zap, Tag } from 'lucide-react';

export function Offers() {
  const [timeLeft, setTimeLeft] = useState({
    days: 7,
    hours: 14,
    minutes: 32,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
        }
        if (hours < 0) {
          hours = 23;
          days--;
        }
        if (days < 0) {
          return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const bundles = [
    { name: 'Family Mega Pack', original: 4999, price: 2999, discount: '40% OFF', icon: <Gift className="w-8 h-8 text-primary" /> },
    { name: 'Kids Safe Bundle', original: 1999, price: 1399, discount: '30% OFF', icon: <Zap className="w-8 h-8 text-secondary" /> },
    { name: 'Premium Sky Display', original: 8999, price: 5499, discount: 'BOGO', icon: <Tag className="w-8 h-8 text-accent" /> },
  ];

  return (
    <section id="offers" className="py-24 relative">
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <Reveal>
          <div className="neumorph-inset rounded-[3rem] p-8 md:p-12 lg:p-16 relative overflow-hidden">
            {/* Glow effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-radial-gradient pointer-events-none opacity-50"></div>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
              <div className="text-center lg:text-left space-y-8">
                <div className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-bold tracking-widest uppercase border border-primary/30">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                  </span>
                  Limited Time Offer
                </div>
                
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground">
                  Diwali Mega Sale <br/>
                  <span className="text-primary text-glow mt-2 inline-block">Up to 40% OFF</span>
                </h2>
                
                <p className="text-lg text-muted-foreground max-w-md mx-auto lg:mx-0">
                  Celebrate bigger and brighter this year with our exclusive festival bundle offers. Order now before stock runs out!
                </p>
                
                {/* Countdown */}
                <div className="flex gap-4 justify-center lg:justify-start">
                  {[
                    { label: 'Days', value: timeLeft.days },
                    { label: 'Hours', value: timeLeft.hours },
                    { label: 'Mins', value: timeLeft.minutes },
                    { label: 'Secs', value: timeLeft.seconds }
                  ].map((unit, i) => (
                    <div key={i} className="flex flex-col items-center">
                      <div className="w-16 h-16 md:w-20 md:h-20 neumorph rounded-2xl flex items-center justify-center text-2xl md:text-3xl font-mono font-bold text-foreground mb-2">
                        {unit.value.toString().padStart(2, '0')}
                      </div>
                      <span className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">{unit.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="grid gap-6">
                {bundles.map((bundle, i) => (
                  <Reveal key={i} delay={i * 100} direction="left">
                    <div className="neumorph rounded-3xl p-6 flex items-center gap-6 group hover:-translate-y-1 transition-transform cursor-pointer">
                      <div className="w-16 h-16 rounded-2xl neumorph-inset flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                        {bundle.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-serif font-bold text-xl mb-1">{bundle.name}</h3>
                        <div className="flex items-center gap-3">
                          <span className="text-2xl font-bold text-foreground">₹{bundle.price}</span>
                          <span className="text-sm line-through text-muted-foreground">₹{bundle.original}</span>
                        </div>
                      </div>
                      <div className="hidden sm:flex w-16 h-16 rounded-full bg-primary text-primary-foreground flex-col items-center justify-center text-center leading-none transform rotate-12 group-hover:rotate-0 transition-transform shadow-[0_0_15px_rgba(255,107,53,0.5)]">
                        <span className="text-lg font-bold">{bundle.discount.split(' ')[0]}</span>
                        <span className="text-[10px] font-medium">{bundle.discount.split(' ')[1]}</span>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

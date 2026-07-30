import React, { useState, useEffect, useRef } from 'react';
import { Reveal } from '@/components/ui/reveal';
import { Star, ThumbsUp, Shield, Package, Truck, Users, Clock } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

const reasons = [
  { title: 'Premium Quality', desc: 'Highest grade chemicals for brighter, safer bursts.', icon: <Star className="w-6 h-6 text-secondary" /> },
  { title: 'Best Prices', desc: 'Direct from Sivakasi manufacturers to you.', icon: <ThumbsUp className="w-6 h-6 text-primary" /> },
  { title: 'Genuine Products', desc: '100% authentic branded fireworks guaranteed.', icon: <Shield className="w-6 h-6 text-green-500" /> },
  { title: 'Safe Packaging', desc: 'Multi-layer corrugated boxes for safe transit.', icon: <Package className="w-6 h-6 text-accent" /> },
  { title: 'Fast Delivery', desc: 'Dedicated logistics network for quick shipping.', icon: <Truck className="w-6 h-6 text-blue-500" /> },
  { title: 'Bulk Orders', desc: 'Special wholesale rates for large requirements.', icon: <Users className="w-6 h-6 text-purple-500" /> },
  { title: 'Trusted Since 1998', desc: 'Over two decades of making celebrations special.', icon: <Clock className="w-6 h-6 text-orange-500" /> },
];

function Counter({ end, suffix = '', label }: { end: number, suffix?: string, label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const { hasIntersected } = useIntersectionObserver(ref);

  useEffect(() => {
    if (hasIntersected) {
      let startTimestamp: number;
      const duration = 2000;
      
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        
        // easeOutQuart
        const ease = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(ease * end));
        
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      
      window.requestAnimationFrame(step);
    }
  }, [hasIntersected, end]);

  return (
    <div ref={ref} className="text-center p-6 neumorph rounded-3xl flex-1 min-w-[200px]">
      <div className="text-4xl md:text-5xl font-serif font-bold text-primary mb-2 tracking-tight">
        {count}{suffix}
      </div>
      <div className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">{label}</div>
    </div>
  );
}

export function WhyChooseUs() {
  return (
    <section className="py-24 relative overflow-hidden bg-card/30">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-serif font-bold inline-block relative">
              Why Amutham?
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-1 bg-secondary rounded-full shadow-[0_0_10px_rgba(255,215,0,0.5)]"></div>
            </h2>
          </Reveal>
        </div>

        <div className="flex flex-wrap justify-center gap-6 mb-20">
          {reasons.map((reason, i) => (
            <Reveal key={i} delay={i * 100} className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]">
              <div className="neumorph rounded-3xl p-6 h-full flex flex-col items-center text-center transition-transform hover:-translate-y-2">
                <div className="w-14 h-14 rounded-full neumorph-inset flex items-center justify-center mb-4">
                  {reason.icon}
                </div>
                <h3 className="font-serif font-bold text-lg mb-2">{reason.title}</h3>
                <p className="text-sm text-muted-foreground">{reason.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          <Reveal delay={200} className="flex-1 min-w-[250px]">
            <Counter end={5000} suffix="+" label="Happy Customers" />
          </Reveal>
          <Reveal delay={400} className="flex-1 min-w-[250px]">
            <Counter end={25} suffix="+" label="Years Experience" />
          </Reveal>
          <Reveal delay={600} className="flex-1 min-w-[250px]">
            <Counter end={500} suffix="+" label="Products Available" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import React, { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';
import { ShieldCheck, Star, Truck, ChevronDown } from 'lucide-react';

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      color: string;
      life: number;
      maxLife: number;
      size: number;
    }> = [];

    let rockets: Array<{
      x: number;
      y: number;
      vy: number;
      color: string;
      targetY: number;
      exploded: boolean;
    }> = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', resize);
    resize();

    const colors = ['#ff6b35', '#ffd700', '#ff9500', '#ffffff'];

    const createExplosion = (x: number, y: number, color: string) => {
      for (let i = 0; i < 60; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3 + 1;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: Math.random() > 0.5 ? color : colors[Math.floor(Math.random() * colors.length)],
          life: 0,
          maxLife: Math.random() * 60 + 40,
          size: Math.random() * 2 + 1
        });
      }
    };

    const launchRocket = () => {
      if (Math.random() < 0.03) {
        rockets.push({
          x: Math.random() * (canvas.width * 0.8) + (canvas.width * 0.1),
          y: canvas.height,
          vy: -(Math.random() * 3 + 4),
          color: colors[Math.floor(Math.random() * colors.length)],
          targetY: Math.random() * (canvas.height * 0.5) + (canvas.height * 0.1),
          exploded: false
        });
      }
    };

    let animationFrame: number;

    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      launchRocket();

      rockets.forEach((rocket, index) => {
        if (!rocket.exploded) {
          rocket.y += rocket.vy;
          
          // Rocket trail
          ctx.fillStyle = rocket.color;
          ctx.beginPath();
          ctx.arc(rocket.x, rocket.y, 2, 0, Math.PI * 2);
          ctx.fill();

          if (rocket.y <= rocket.targetY || rocket.vy >= 0) {
            rocket.exploded = true;
            createExplosion(rocket.x, rocket.y, rocket.color);
            rockets.splice(index, 1);
          }
        }
      });

      particles.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05; // gravity
        p.life++;

        if (p.life >= p.maxLife) {
          particles.splice(index, 1);
        } else {
          ctx.globalAlpha = 1 - (p.life / p.maxLife);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      });

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  const scrollToCollections = () => {
    document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Canvas */}
      <div className="absolute inset-0 z-0 bg-radial-gradient"></div>
      <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-60 mix-blend-screen" />

      {/* Floating Badges */}
      <div className="absolute inset-0 z-10 pointer-events-none hidden md:block">
        <div className="absolute top-[20%] left-[10%] animate-[bounce_4s_infinite] duration-1000">
          <div className="neumorph bg-card px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium">
            <ShieldCheck className="w-4 h-4 text-primary" /> Safe & Certified
          </div>
        </div>
        <div className="absolute top-[30%] right-[12%] animate-[bounce_5s_infinite] duration-1000 delay-300">
          <div className="neumorph bg-card px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium">
            <Star className="w-4 h-4 text-secondary" /> Premium Quality
          </div>
        </div>
        <div className="absolute bottom-[25%] left-[15%] animate-[bounce_6s_infinite] duration-1000 delay-500">
          <div className="neumorph bg-card px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium">
            <Truck className="w-4 h-4 text-primary" /> Fast Delivery
          </div>
        </div>
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 text-center max-w-5xl">
        <Reveal direction="up" duration={1000}>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground leading-tight tracking-tight mb-6">
            Celebrate Every Moment with <br/>
            <span className="text-primary text-glow italic pr-2 pb-2 inline-block">Premium</span> Fireworks
          </h1>
        </Reveal>

        <Reveal direction="up" delay={200} duration={1000}>
          <p className="text-lg sm:text-xl md:text-2xl text-foreground/80 max-w-3xl mx-auto mb-10 leading-relaxed font-light">
            Discover high-quality crackers for Diwali, weddings, birthdays, temple festivals, and every celebration. Let your moments shine brighter.
          </p>
        </Reveal>

        <Reveal direction="up" delay={400} duration={1000}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button size="lg" className="rounded-full w-full sm:w-auto text-lg px-10 h-16 shadow-xl shadow-primary/20" onClick={scrollToCollections}>
              Shop Collection
            </Button>
            <Button variant="secondary" size="lg" className="rounded-full w-full sm:w-auto text-lg px-10 h-16 shadow-xl shadow-secondary/10" onClick={() => document.getElementById('offers')?.scrollIntoView({ behavior: 'smooth' })}>
              View Festival Offers
            </Button>
          </div>
        </Reveal>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center animate-bounce cursor-pointer" onClick={scrollToCollections}>
        <span className="text-sm text-muted-foreground uppercase tracking-widest mb-2 font-medium">Scroll</span>
        <div className="w-10 h-10 rounded-full neumorph-inset flex items-center justify-center">
          <ChevronDown className="w-5 h-5 text-primary" />
        </div>
      </div>
    </section>
  );
}

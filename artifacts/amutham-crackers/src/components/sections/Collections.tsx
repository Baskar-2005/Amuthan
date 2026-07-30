import React from 'react';
import { Reveal } from '@/components/ui/reveal';

const categories = [
  { name: 'Gift Boxes', items: '12 Items', icon: '🎁', img: '/attached_assets/generated_images/cat_gift_boxes.png' },
  { name: 'Family Packs', items: '8 Items', icon: '👨‍👩‍👧‍👦', img: '/attached_assets/generated_images/cat_family_packs.png' },
  { name: 'Kids Collection', items: '24 Items', icon: '👶', img: '/attached_assets/generated_images/cat_kids_collection.png' },
  { name: 'Fancy Fireworks', items: '36 Items', icon: '✨', img: '/attached_assets/generated_images/cat_fancy_fireworks.png' },
  { name: 'Sky Shots', items: '42 Items', icon: '🚀', img: '/attached_assets/generated_images/cat_sky_shots.png' },
  { name: 'Ground Spinners', items: '15 Items', icon: '🌀', img: '/attached_assets/generated_images/cat_ground_spinners.png' },
  { name: 'Sparklers', items: '18 Items', icon: '🪄', img: '/attached_assets/generated_images/cat_sparklers.png' },
  { name: 'Rockets', items: '20 Items', icon: '🌠', img: '/attached_assets/generated_images/cat_rockets.png' },
  { name: 'Flower Pots', items: '14 Items', icon: '🌋', img: '/attached_assets/generated_images/cat_flower_pots.png' },
  { name: 'Atom Bombs', items: '10 Items', icon: '💣', img: '/attached_assets/generated_images/cat_atom_bombs.png' },
];

export function Collections() {
  return (
    <section id="collections" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-serif font-bold inline-block relative">
              Featured Collections
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-1 bg-primary rounded-full shadow-[0_0_10px_rgba(255,107,53,0.5)]"></div>
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
          {categories.map((cat, i) => (
            <Reveal key={cat.name} delay={i * 50} direction="up" className="h-full">
              <div className="group h-full neumorph rounded-3xl p-4 sm:p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(255,107,53,0.2)]">
                <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full neumorph-inset mb-4 flex items-center justify-center overflow-hidden p-2 relative group-hover:bg-primary/5 transition-colors">
                  <div className="absolute inset-0 bg-cover bg-center opacity-80 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-500 scale-100 group-hover:scale-110" style={{ backgroundImage: `url(${cat.img})` }}></div>
                  <span className="text-3xl sm:text-4xl relative z-10 drop-shadow-md">{cat.icon}</span>
                </div>
                <h3 className="font-serif font-semibold text-lg sm:text-xl mb-1 group-hover:text-primary transition-colors">{cat.name}</h3>
                <p className="text-sm text-muted-foreground font-medium">{cat.items}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

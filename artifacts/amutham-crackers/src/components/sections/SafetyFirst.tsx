import React from 'react';
import { Reveal } from '@/components/ui/reveal';
import { AlertTriangle, Flame, Ruler, Box, BookOpen, Trash2 } from 'lucide-react';

const tips = [
  { title: 'Keep Away from Children', desc: 'Store fireworks out of reach. Adult supervision is mandatory at all times.', icon: <AlertTriangle className="w-6 h-6 text-destructive" /> },
  { title: 'No Naked Flames', desc: 'Never smoke or use naked flames near fireworks storage or during lighting.', icon: <Flame className="w-6 h-6 text-primary" /> },
  { title: 'Safe Distance', desc: 'Maintain at least a 5-meter distance after lighting any aerial firework.', icon: <Ruler className="w-6 h-6 text-secondary" /> },
  { title: 'Store Safely', desc: 'Keep boxes in a cool, dry place away from flammable materials.', icon: <Box className="w-6 h-6 text-accent" /> },
  { title: 'Read Instructions', desc: 'Always read the label on the individual cracker before use.', icon: <BookOpen className="w-6 h-6 text-blue-500" /> },
  { title: 'Dispose Safely', desc: 'Keep a bucket of water nearby to drop spent sparklers and duds into.', icon: <Trash2 className="w-6 h-6 text-green-500" /> },
];

export function SafetyFirst() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <Reveal>
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full neumorph text-destructive mb-6">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Celebrate Safely
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Your safety is our priority. Please follow these essential guidelines to ensure a joyful and accident-free celebration.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tips.map((tip, i) => (
            <Reveal key={i} delay={i * 100} direction="up">
              <div className="neumorph-inset rounded-3xl p-6 h-full flex items-start gap-4">
                <div className="w-12 h-12 rounded-full neumorph flex items-center justify-center shrink-0">
                  {tip.icon}
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2 text-foreground">{tip.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{tip.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

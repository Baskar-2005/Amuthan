import React, { useState } from 'react';
import { Reveal } from '@/components/ui/reveal';
import { Maximize2, X } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

const images = [
  '/attached_assets/generated_images/gallery_1.png',
  '/attached_assets/generated_images/gallery_2.png',
  '/attached_assets/generated_images/gallery_3.png',
  '/attached_assets/generated_images/gallery_4.png',
  '/attached_assets/generated_images/gallery_5.png',
  '/attached_assets/generated_images/gallery_6.png',
  '/attached_assets/generated_images/gallery_7.png',
  '/attached_assets/generated_images/gallery_8.png',
];

export function Gallery() {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-serif font-bold inline-block relative">
              Celebration Gallery
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-1 bg-secondary rounded-full shadow-[0_0_10px_rgba(255,215,0,0.5)]"></div>
            </h2>
          </Reveal>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {images.map((src, i) => (
            <Reveal key={i} delay={(i % 4) * 100}>
              <div 
                className="group relative rounded-3xl overflow-hidden neumorph-inset p-2 cursor-pointer break-inside-avoid"
                onClick={() => setSelectedImg(src)}
              >
                <img 
                  src={src} 
                  alt={`Gallery image ${i+1}`} 
                  className="w-full h-auto rounded-2xl transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-2 rounded-2xl bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white transform scale-50 group-hover:scale-100 transition-transform duration-300">
                    <Maximize2 className="w-6 h-6" />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedImg} onOpenChange={(o) => !o && setSelectedImg(null)}>
        <DialogContent className="max-w-5xl w-full h-[80vh] p-0 overflow-hidden bg-transparent border-0 neumorph flex flex-col">
          <div className="sr-only">
            <DialogTitle>Image Viewer</DialogTitle>
          </div>
          <div className="relative w-full h-full p-2 bg-card rounded-[2.5rem]">
            {selectedImg && (
              <img 
                src={selectedImg} 
                alt="Enlarged view" 
                className="w-full h-full object-contain rounded-[2rem] bg-black/10" 
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}

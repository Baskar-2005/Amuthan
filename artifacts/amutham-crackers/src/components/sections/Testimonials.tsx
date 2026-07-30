import React, { useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { Reveal } from '@/components/ui/reveal';
import { Star, Quote } from 'lucide-react';

const reviews = [
  { name: 'Priya', location: 'Chennai', rating: 5, text: 'Absolutely stunned by the quality! The sky shots lit up our entire street and the colors were so vibrant. Packaging was excellent and safe.', avatar: '/attached_assets/generated_images/avatar_1.png' },
  { name: 'Rajesh Kumar', location: 'Coimbatore', rating: 5, text: 'I have been ordering from Amutham for 3 years now. Their prices are unbeatable and they always deliver genuine Sivakasi products.', avatar: '/attached_assets/generated_images/avatar_2.png' },
  { name: 'The Sharma Family', location: 'Bangalore', rating: 4, text: 'The family mega pack was perfect for us. The kids loved the sparklers and we enjoyed the flower pots. Great customer service too.', avatar: '/attached_assets/generated_images/avatar_3.png' },
  { name: 'Lakshmi', location: 'Madurai', rating: 5, text: 'Reminds me of my childhood Diwali. The ground spinners spin perfectly without scattering. Very happy with the purchase.', avatar: '/attached_assets/generated_images/avatar_4.png' },
  { name: 'Karthik', location: 'Trichy', rating: 5, text: 'Ordered the premium gift box for my office staff. Everyone loved it. The presentation is top-notch and premium.', avatar: '/attached_assets/generated_images/avatar_2.png' },
  { name: 'Anitha', location: 'Salem', rating: 5, text: 'Safe, reliable, and exactly as described on the website. The delivery was fast despite the festival rush.', avatar: '/attached_assets/generated_images/avatar_1.png' },
];

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });

  useEffect(() => {
    if (!emblaApi) return;
    
    // Auto-scroll logic
    let intervalId: NodeJS.Timeout;
    
    const startAutoplay = () => {
      intervalId = setInterval(() => {
        if (emblaApi.canScrollNext()) {
          emblaApi.scrollNext();
        } else {
          emblaApi.scrollTo(0);
        }
      }, 4000);
    };

    const stopAutoplay = () => {
      clearInterval(intervalId);
    };

    startAutoplay();

    const rootNode = emblaApi.rootNode();
    rootNode.addEventListener('mouseenter', stopAutoplay);
    rootNode.addEventListener('mouseleave', startAutoplay);

    return () => {
      stopAutoplay();
      rootNode.removeEventListener('mouseenter', stopAutoplay);
      rootNode.removeEventListener('mouseleave', startAutoplay);
    };
  }, [emblaApi]);

  return (
    <section className="py-24 overflow-hidden bg-card/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-serif font-bold inline-block relative">
              Happy Customers
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-1 bg-primary rounded-full shadow-[0_0_10px_rgba(255,107,53,0.5)]"></div>
            </h2>
          </Reveal>
        </div>

        <div className="max-w-7xl mx-auto" ref={emblaRef}>
          <div className="flex -ml-4">
            {reviews.map((review, i) => (
              <div key={i} className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-4">
                <div className="neumorph rounded-[2.5rem] p-8 h-full flex flex-col relative mx-2 my-4">
                  <div className="absolute top-8 right-8 text-primary/20">
                    <Quote className="w-12 h-12" fill="currentColor" />
                  </div>
                  
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className={`w-5 h-5 ${j < review.rating ? 'fill-secondary text-secondary' : 'fill-muted text-muted'}`} />
                    ))}
                  </div>
                  
                  <p className="text-foreground/80 leading-relaxed flex-1 mb-8 italic">
                    "{review.text}"
                  </p>
                  
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="w-14 h-14 rounded-full overflow-hidden neumorph-inset p-1">
                      <img src={review.avatar} alt={review.name} className="w-full h-full object-cover rounded-full" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground font-serif">{review.name}</h4>
                      <span className="text-sm text-muted-foreground">{review.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

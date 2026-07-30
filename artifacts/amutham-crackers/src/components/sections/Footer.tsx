import React from 'react';
import { SiInstagram, SiFacebook, SiYoutube, SiWhatsapp } from 'react-icons/si';

export function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative pt-24 pb-12 mt-12">
      {/* Top Neumorphic Border */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[90%] max-w-7xl h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-2xl text-secondary">✨</span>
              <span className="font-serif text-2xl font-bold tracking-wide text-foreground">
                Amutham <span className="text-primary text-glow">Crackers</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Lighting up your celebrations since 1998. Premium quality fireworks delivered safely to your doorstep. Make every moment spectacular.
            </p>
            <div className="flex gap-4">
              {[SiInstagram, SiFacebook, SiYoutube, SiWhatsapp].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full neumorph flex items-center justify-center text-foreground hover:text-primary transition-colors hover:-translate-y-1">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><button onClick={() => scrollTo('home')} className="hover:text-primary transition-colors">Home</button></li>
              <li><button onClick={() => scrollTo('collections')} className="hover:text-primary transition-colors">Collections</button></li>
              <li><button onClick={() => scrollTo('offers')} className="hover:text-primary transition-colors">Festival Offers</button></li>
              <li><button onClick={() => scrollTo('products')} className="hover:text-primary transition-colors">Shop</button></li>
              <li><button onClick={() => scrollTo('gallery')} className="hover:text-primary transition-colors">Gallery</button></li>
              <li><button onClick={() => scrollTo('contact')} className="hover:text-primary transition-colors">Contact Us</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-6">Top Categories</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="#products" className="hover:text-primary transition-colors">Family Gift Boxes</a></li>
              <li><a href="#products" className="hover:text-primary transition-colors">Aerial Sky Shots</a></li>
              <li><a href="#products" className="hover:text-primary transition-colors">Kids Safe Sparklers</a></li>
              <li><a href="#products" className="hover:text-primary transition-colors">Ground Spinners</a></li>
              <li><a href="#products" className="hover:text-primary transition-colors">Flower Pot Fountains</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">Subscribe to get updates on early-bird Diwali offers and new arrivals.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full h-12 px-4 rounded-full neumorph-inset bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="w-12 h-12 rounded-full neumorph bg-primary text-primary-foreground flex items-center justify-center shrink-0 hover:brightness-110">
                →
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground font-medium">
          <p>© {new Date().getFullYear()} Amutham Crackers Shop. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-foreground transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';
import { Reveal } from '@/components/ui/reveal';
import { Button } from '@/components/ui/button';
import { Heart, Eye, ShoppingCart } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const categories = ['All', 'Aerial', 'Ground', 'Kids', 'Premium'];

const products = [
  { id: '1', name: 'Premium Golden Sparklers', category: 'Kids', price: 299, originalPrice: 499, status: 'In Stock', img: '/attached_assets/generated_images/prod_golden_sparklers.png', desc: 'Box of 100 premium thick golden wire sparklers. Perfect for kids, emits a bright, warm glow without smoke.' },
  { id: '2', name: '240-Shot Mega Aerial Repeater', category: 'Aerial', price: 3499, originalPrice: 4500, status: 'Limited', img: '/attached_assets/generated_images/prod_mega_skyshot.png', desc: 'Massive night sky display. 240 continuous shots with multi-color starbursts and crackling effects.' },
  { id: '3', name: 'Giant Color Flower Pot', category: 'Ground', price: 450, originalPrice: 600, status: 'In Stock', img: '/attached_assets/generated_images/prod_giant_flowerpot.png', desc: 'Traditional Anar that erupts in a tall fountain of changing colors. Long-lasting and extremely bright.' },
  { id: '4', name: 'Deluxe Gift Box', category: 'Premium', price: 1999, originalPrice: 2599, status: 'Sold Out', img: '/attached_assets/generated_images/prod_deluxe_giftbox.png', desc: 'A beautifully packaged assortment of our best-selling fireworks. Perfect for gifting.' },
  { id: '5', name: 'Whistling Rockets', category: 'Aerial', price: 350, originalPrice: 500, status: 'In Stock', img: '/attached_assets/generated_images/prod_whistling_rockets.png', desc: 'Pack of 10 tall rockets that fly high with a loud whistle and end with a bright starburst.' },
  { id: '6', name: 'Magic Ground Spinners', category: 'Ground', price: 150, originalPrice: 250, status: 'In Stock', img: '/attached_assets/generated_images/prod_magic_spinners.png', desc: 'Box of 25 large chakras that spin rapidly on the ground creating a wide circle of golden fire.' },
];

export function Products() {
  const [activeTab, setActiveTab] = useState('All');
  const [quickView, setQuickView] = useState<typeof products[0] | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const { addToCart } = useCart();

  const filtered = activeTab === 'All' ? products : products.filter(p => p.category === activeTab);

  const toggleWishlist = (id: string) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleAdd = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.img
    });
    toast.success("Added to cart! 🎆", {
      description: `${product.name} has been added to your shopping bag.`,
    });
  };

  return (
    <section id="products" className="py-24">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-serif font-bold inline-block relative mb-8">
              Product Showcase
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-1 bg-primary rounded-full shadow-[0_0_10px_rgba(255,107,53,0.5)]"></div>
            </h2>
          </Reveal>
          
          <Reveal delay={100}>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
                    activeTab === cat 
                      ? 'neumorph-inset text-primary' 
                      : 'neumorph text-foreground/80 hover:text-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((product, i) => (
            <Reveal key={product.id} delay={i * 100} direction="up">
              <div className="group neumorph rounded-[2rem] p-5 flex flex-col h-full transition-all hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(255,107,53,0.15)] relative">
                
                {/* Badges */}
                <div className="absolute top-8 left-8 z-10 flex flex-col gap-2">
                  {product.originalPrice > product.price && (
                    <span className="bg-destructive text-destructive-foreground text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                      {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                    </span>
                  )}
                  {product.status === 'Limited' && (
                    <span className="bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                      Limited Stock
                    </span>
                  )}
                  {product.status === 'Sold Out' && (
                    <span className="bg-muted text-muted-foreground text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                      Sold Out
                    </span>
                  )}
                </div>

                {/* Wishlist toggle */}
                <button 
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-8 right-8 z-10 w-10 h-10 rounded-full neumorph-sm flex items-center justify-center transition-colors hover:text-destructive"
                >
                  <Heart className={`w-5 h-5 ${wishlist.includes(product.id) ? 'fill-destructive text-destructive' : ''}`} />
                </button>

                {/* Image */}
                <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden neumorph-inset mb-6 relative">
                  <img 
                    src={product.img} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90"
                    loading="lazy"
                  />
                  {/* Quick view overlay */}
                  <div className="absolute inset-0 bg-background/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button variant="secondary" className="rounded-full" onClick={() => setQuickView(product)}>
                      <Eye className="w-4 h-4 mr-2" /> Quick View
                    </Button>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col">
                  <div className="text-xs font-bold text-primary tracking-widest uppercase mb-2">{product.category}</div>
                  <h3 className="font-serif font-bold text-xl mb-4 line-clamp-2">{product.name}</h3>
                  
                  <div className="mt-auto flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-foreground">₹{product.price}</span>
                      {product.originalPrice > product.price && (
                        <span className="text-sm line-through text-muted-foreground ml-2">₹{product.originalPrice}</span>
                      )}
                    </div>
                    
                    <Button 
                      size="icon" 
                      className="rounded-full w-12 h-12 relative overflow-hidden"
                      disabled={product.status === 'Sold Out'}
                      onClick={() => handleAdd(product)}
                    >
                      <ShoppingCart className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Dialog open={!!quickView} onOpenChange={(o) => !o && setQuickView(null)}>
        <DialogContent className="max-w-3xl overflow-hidden p-0 gap-0 border-0 bg-transparent neumorph">
          {quickView && (
            <div className="grid md:grid-cols-2 rounded-[2rem] overflow-hidden bg-card h-[500px]">
              <div className="relative h-full">
                <img src={quickView.img} alt={quickView.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="text-sm font-bold text-primary tracking-widest uppercase mb-2">{quickView.category}</div>
                <DialogTitle className="text-3xl mb-4">{quickView.name}</DialogTitle>
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-3xl font-bold text-foreground">₹{quickView.price}</span>
                  {quickView.originalPrice > quickView.price && (
                    <span className="text-lg line-through text-muted-foreground">₹{quickView.originalPrice}</span>
                  )}
                </div>
                <DialogDescription className="text-base text-foreground/80 mb-8 leading-relaxed">
                  {quickView.desc}
                </DialogDescription>
                <Button 
                  size="lg" 
                  className="rounded-full w-full"
                  disabled={quickView.status === 'Sold Out'}
                  onClick={() => {
                    handleAdd(quickView);
                    setQuickView(null);
                  }}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  {quickView.status === 'Sold Out' ? 'Out of Stock' : 'Add to Cart'}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

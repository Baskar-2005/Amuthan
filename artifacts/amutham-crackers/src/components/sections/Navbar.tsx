import React, { useEffect, useRef } from 'react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { ShoppingBag, Search, Heart, Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const { theme, setTheme } = useTheme();
  const { cartCount } = useCart();
  const lastScrollY = useRef(0);
  const [hidden, setHidden] = React.useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      if (currentScrollY > 200) {
        if (currentScrollY > lastScrollY.current) {
          setHidden(true); // scrolling down
        } else {
          setHidden(false); // scrolling up
        }
      } else {
        setHidden(false);
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Collections', href: '#collections' },
    { name: 'Festival Offers', href: '#offers' },
    { name: 'Products', href: '#products' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const top = element.getBoundingClientRect().top + window.pageYOffset - 100;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          scrolled ? 'top-4 px-4 sm:px-8' : 'top-0 px-4 sm:px-8 py-4'
        } ${hidden ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`}
      >
        <div className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-500 ${
          scrolled ? 'neumorph bg-card/90 backdrop-blur-md rounded-full px-6 py-3' : 'px-4 py-2'
        }`}>
          
          <div className="flex items-center gap-2">
            <span className="text-2xl animate-pulse text-secondary">✨</span>
            <a href="#home" onClick={(e) => scrollToSection(e, '#home')} className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-foreground">
              Amutham <span className="text-primary text-glow">Crackers</span>
            </a>
          </div>

          <div className="hidden lg:flex items-center gap-1 xl:gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="px-4 py-2 text-sm font-medium rounded-full text-foreground/80 hover:text-primary hover:neumorph-inset transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full w-10 h-10 hidden sm:flex neumorph-sm"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4 text-secondary" /> : <Moon className="h-4 w-4" />}
            </Button>
            
            <Button variant="ghost" size="icon" className="rounded-full w-10 h-10 hidden sm:flex neumorph-sm">
              <Search className="h-4 w-4" />
            </Button>
            
            <Button variant="ghost" size="icon" className="rounded-full w-10 h-10 hidden sm:flex neumorph-sm">
              <Heart className="h-4 w-4 text-destructive" />
            </Button>
            
            <Button variant="neumorph" size="icon" className="rounded-full w-12 h-12 relative overflow-visible bg-primary text-primary-foreground group">
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-secondary text-secondary-foreground text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-background animate-in zoom-in">
                  {cartCount}
                </span>
              )}
            </Button>

            <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full w-10 h-10 lg:hidden neumorph-sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div 
        className={`fixed inset-0 z-40 bg-background/95 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col h-full justify-center px-8 pb-20">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-2xl font-serif font-medium text-foreground hover:text-primary transition-colors text-center"
              >
                {link.name}
              </a>
            ))}
            
            <div className="flex justify-center gap-6 mt-8">
              <Button
                variant="neumorph"
                size="icon"
                className="rounded-full w-12 h-12"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              >
                {theme === 'dark' ? <Sun className="h-5 w-5 text-secondary" /> : <Moon className="h-5 w-5" />}
              </Button>
              <Button variant="neumorph" size="icon" className="rounded-full w-12 h-12">
                <Search className="h-5 w-5" />
              </Button>
              <Button variant="neumorph" size="icon" className="rounded-full w-12 h-12">
                <Heart className="h-5 w-5 text-destructive" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

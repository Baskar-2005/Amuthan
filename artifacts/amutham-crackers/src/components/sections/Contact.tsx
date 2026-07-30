import React from 'react';
import { Reveal } from '@/components/ui/reveal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { toast } from 'sonner';

export function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message Sent!", {
      description: "We'll get back to you as soon as possible.",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Contact Info */}
          <div>
            <Reveal>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
                Let's Make Your Event <br/>
                <span className="text-primary text-glow italic">Spectacular</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-12 max-w-md">
                Have a question about our products, or need a custom quote for a large celebration? Reach out to us.
              </p>
            </Reveal>

            <div className="grid sm:grid-cols-2 gap-6">
              <Reveal delay={100} direction="up">
                <div className="neumorph rounded-3xl p-6 h-full">
                  <div className="w-12 h-12 rounded-full neumorph-inset flex items-center justify-center text-primary mb-4">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold mb-2">Our Store</h4>
                  <p className="text-sm text-muted-foreground">123 Fireworks Street, Sivakasi, Tamil Nadu 626123</p>
                </div>
              </Reveal>

              <Reveal delay={200} direction="up">
                <div className="neumorph rounded-3xl p-6 h-full">
                  <div className="w-12 h-12 rounded-full neumorph-inset flex items-center justify-center text-secondary mb-4">
                    <Phone className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold mb-2">Call Us</h4>
                  <p className="text-sm text-muted-foreground">+91 98765 43210<br/>+91 87654 32109</p>
                </div>
              </Reveal>

              <Reveal delay={300} direction="up">
                <div className="neumorph rounded-3xl p-6 h-full">
                  <div className="w-12 h-12 rounded-full neumorph-inset flex items-center justify-center text-accent mb-4">
                    <Mail className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold mb-2">Email</h4>
                  <p className="text-sm text-muted-foreground">hello@amuthamcrackers.com<br/>sales@amuthamcrackers.com</p>
                </div>
              </Reveal>

              <Reveal delay={400} direction="up">
                <div className="neumorph rounded-3xl p-6 h-full">
                  <div className="w-12 h-12 rounded-full neumorph-inset flex items-center justify-center text-green-500 mb-4">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold mb-2">Working Hours</h4>
                  <p className="text-sm text-muted-foreground">Mon - Sun<br/>9:00 AM - 9:00 PM</p>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Contact Form */}
          <Reveal delay={300} direction="left" className="h-full">
            <div className="neumorph rounded-[3rem] p-8 md:p-12 h-full">
              <h3 className="text-2xl font-serif font-bold mb-8">Send us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold ml-4">Full Name</label>
                  <Input required placeholder="Enter your name" />
                </div>
                
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold ml-4">Email Address</label>
                    <Input required type="email" placeholder="john@example.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold ml-4">Phone Number</label>
                    <Input required type="tel" placeholder="+91" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold ml-4">Message</label>
                  <Textarea required placeholder="Tell us what you need..." />
                </div>

                <Button type="submit" size="lg" className="w-full rounded-full mt-4 h-14">
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

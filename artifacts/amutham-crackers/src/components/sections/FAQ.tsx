import React from 'react';
import { Reveal } from '@/components/ui/reveal';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Do you deliver all over India?",
    a: "We currently deliver our premium fireworks across Tamil Nadu, Karnataka, Kerala, Andhra Pradesh, and Telangana via our dedicated safe logistics network."
  },
  {
    q: "Are your fireworks certified and safe?",
    a: "Yes, 100%. All our products are sourced directly from licensed Sivakasi manufacturers and pass strict quality control standards for safety and performance."
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major UPI apps (GPay, PhonePe, Paytm), Credit/Debit cards, and Net Banking through our secure payment gateway. COD is available for select pin codes."
  },
  {
    q: "Can I place a bulk order for a wedding or temple festival?",
    a: "Absolutely! We offer special wholesale pricing for bulk orders. Please use the contact form or call us directly to discuss your requirements."
  },
  {
    q: "How long does delivery take?",
    a: "Standard delivery takes 3-5 working days. During peak Diwali season, we recommend ordering at least 10 days in advance to avoid last-minute delays."
  },
  {
    q: "What is your return policy?",
    a: "Due to the explosive nature of the products, we cannot accept returns once delivered. However, if you receive damaged packaging, please contact us within 24 hours with photos."
  },
  {
    q: "Do you sell green/eco-friendly crackers?",
    a: "Yes, the majority of our catalog consists of NEERI-certified Green Crackers which produce 30% less emissions and reduced noise levels."
  },
  {
    q: "How should I store the fireworks until the event?",
    a: "Store them in their original packaging in a cool, dry place out of direct sunlight and away from any electrical points or flammable materials."
  }
];

export function FAQ() {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-serif font-bold inline-block relative">
              Frequently Asked Questions
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-1 bg-primary rounded-full shadow-[0_0_10px_rgba(255,107,53,0.5)]"></div>
            </h2>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left text-lg font-serif">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

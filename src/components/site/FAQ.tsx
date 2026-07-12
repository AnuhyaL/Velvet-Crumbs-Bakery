import { motion } from "motion/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Do you take custom cake orders?",
    a: "Yes — for celebrations, weddings, and corporate gifting. We require 7 days notice for custom cakes and 14 days for tiered or sculpted designs. Email hello@velvetcrumbs.co with your date, guest count, and any flavor preferences.",
  },
  {
    q: "What about allergens and dietary needs?",
    a: "Every menu item lists allergens in-shop. We always have at least two gluten-free and one vegan option on the daily counter, and full GF/vegan custom orders are available with 10 days notice. Our kitchen handles wheat, dairy, nuts, and eggs — we cannot guarantee a fully allergen-free environment.",
  },
  {
    q: "Can I preorder for pickup?",
    a: "Preorders are open Sunday through Friday for next-day pickup. Place yours online or by phone before 4pm. Boxes are held until noon the following day.",
  },
  {
    q: "Do you ship?",
    a: "We ship our shelf-stable goods — cookies, granola, jam, and seasonal pantry items — anywhere in the continental US. Fresh pastry stays in Brooklyn.",
  },
  {
    q: "Do you host events?",
    a: "The atelier seats twelve for private tastings, pastry classes, and small celebrations on Mondays and Tuesdays. Inquire for a current menu and pricing.",
  },
];

export function FAQ() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-3xl px-6">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">FAQ</p>
          <h2 className="mt-3 font-display text-5xl md:text-6xl leading-[0.95]">
            Good <em className="italic text-gold-gradient not-italic">questions</em>.
          </h2>
        </motion.div>

        <div className="glass rounded-3xl px-6 md:px-10 py-2">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger className="text-left font-display text-lg md:text-xl hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

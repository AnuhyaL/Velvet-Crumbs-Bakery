import { motion } from "motion/react";

const quotes = [
  {
    q: "The burnt honey tart is the single best bite of pastry I've had in New York this year. Period.",
    a: "Eater NY",
    r: "Best of Brooklyn 2024",
  },
  {
    q: "Velvet Crumbs treats butter like it's sacred. You can taste the reverence.",
    a: "Bon Appétit",
    r: "Bakery of the Month",
  },
  {
    q: "I drive 40 minutes for the cardamom bun. I'd drive twice that.",
    a: "Maya R.",
    r: "Regular since 2021",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">Press & Regulars</p>
          <h2 className="mt-3 font-display text-5xl md:text-6xl leading-[0.95]">
            Kindly <em className="italic text-gold-gradient not-italic">obsessed</em> over.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {quotes.map((t, i) => (
            <motion.figure
              key={t.a}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-3xl p-8 flex flex-col"
            >
              <span aria-hidden className="font-display text-6xl leading-none text-gold-gradient">"</span>
              <blockquote className="mt-2 text-lg leading-relaxed">{t.q}</blockquote>
              <figcaption className="mt-6 pt-6 border-t border-white/10">
                <div className="font-display text-lg">{t.a}</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{t.r}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

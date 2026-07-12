import { motion } from "motion/react";

export function Visit() {
  return (
    <section id="visit" className="relative py-32">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="glass-strong rounded-[2.5rem] p-10 md:p-16 text-center relative overflow-hidden"
        >
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-72 w-72 rounded-full bg-[var(--gradient-gold)] opacity-25 blur-3xl pointer-events-none" />
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">Visit</p>
          <h2 className="mt-4 font-display text-5xl md:text-7xl leading-[0.95]">
            Come in for <em className="italic text-gold-gradient not-italic">a slice</em>.
          </h2>
          <p className="mt-6 text-muted-foreground max-w-lg mx-auto">
            We open at sunrise and close when the trays are empty.
            Walk-ins welcome — preorders saved 'til noon.
          </p>

          <div className="mt-10 grid sm:grid-cols-3 gap-6 text-left">
            {[
              { h: "Address", l: ["412 Nostrand Ave", "Brooklyn, NY"] },
              { h: "Hours", l: ["Wed–Sun · 7am–4pm", "Closed Mon & Tue"] },
              { h: "Contact", l: ["hello@velvetcrumbs.co", "(718) 555-0142"] },
            ].map((c) => (
              <div key={c.h} className="glass rounded-2xl p-5">
                <div className="text-xs uppercase tracking-widest text-[var(--gold)]">{c.h}</div>
                {c.l.map((line) => (
                  <div key={line} className="mt-2 text-sm">{line}</div>
                ))}
              </div>
            ))}
          </div>

          <a
            href="mailto:hello@velvetcrumbs.co"
            className="mt-10 inline-block rounded-full px-8 py-3.5 bg-[var(--gradient-gold)] text-[var(--cocoa)] font-medium hover:opacity-90 transition ring-gold"
          >
            Reserve a box
          </a>
        </motion.div>
      </div>

      <footer className="mt-24 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Velvet Crumbs · Baked with butter in Brooklyn.
      </footer>
    </section>
  );
}

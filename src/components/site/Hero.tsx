import { motion } from "motion/react";
import heroCake from "@/assets/hero-cake.jpg";

export function Hero() {
  return (
    <section id="top" className="relative min-h-dvh overflow-hidden pt-32 pb-24 grain">
      {/* Backdrop image */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 -z-10"
      >
        <img
          src={heroCake}
          alt=""
          width={1920}
          height={1080}
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/30 to-background" />
      </motion.div>

      <div className="mx-auto max-w-6xl px-6">
        <motion.span
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]" />
          Patisserie · Est. 2019
        </motion.span>

        <h1 className="mt-8 font-display text-[clamp(3rem,9vw,8rem)] leading-[0.92] tracking-tight max-w-5xl">
          <Reveal delay={0.4}>Decadence</Reveal>{" "}
          <Reveal delay={0.55} className="italic text-gold-gradient">in every</Reveal>{" "}
          <Reveal delay={0.7}>crumb.</Reveal>
        </h1>

        <motion.p
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.05, duration: 0.8 }}
          className="mt-8 max-w-xl text-lg text-muted-foreground leading-relaxed"
        >
          Small-batch cakes, viennoiseries, and confections — slow-fermented,
          hand-finished, and baked daily in our Brooklyn atelier.
        </motion.p>

        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <a href="#menu" className="rounded-full px-6 py-3 bg-[var(--gradient-gold)] text-[var(--cocoa)] font-medium hover:opacity-90 transition ring-gold">
            Explore the menu
          </a>
          <a href="#story" className="rounded-full px-6 py-3 glass hover:bg-white/10 transition ring-gold">
            Our story
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="mt-20 grid grid-cols-3 gap-px overflow-hidden rounded-2xl glass max-w-2xl"
        >
          {[
            { k: "12", l: "Daily bakes" },
            { k: "48h", l: "Slow ferment" },
            { k: "100%", l: "Hand finished" },
          ].map((s) => (
            <div key={s.l} className="px-6 py-5 text-center">
              <div className="font-display text-3xl text-gold-gradient">{s.k}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <span className="inline-block overflow-hidden align-bottom">
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ delay, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={`inline-block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

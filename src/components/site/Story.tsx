import { motion } from "motion/react";
import { useState } from "react";
import { Lightbox } from "./Lightbox";
import hands from "@/assets/story-hands.jpg";

export function Story() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  return (
    <section id="story" className="relative py-32 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[2rem] overflow-hidden glass cursor-zoom-in"
          onClick={() => setLightboxOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && setLightboxOpen(true)}
        >
          <img
            src={hands}
            alt="A baker shaping dough by hand under warm light"
            loading="lazy"
            width={1280}
            height={1600}
            className="w-full h-full object-cover aspect-[4/5]"
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[2rem] pointer-events-none" />
        </motion.div>

        <Lightbox
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          images={[{ src: hands, alt: "A baker shaping dough by hand under warm light" }]}
          currentIndex={0}
        />

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">Our Atelier</p>
          <h2 className="mt-3 font-display text-5xl md:text-6xl leading-[0.95]">
            A quiet kitchen.<br/>
            <em className="italic text-gold-gradient not-italic">Loud</em> flavor.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Velvet Crumbs began in a 200-square-foot Bed-Stuy kitchen with a single
            stand mixer, a stone slab, and the stubborn idea that pastry should feel
            like a love letter. Six years and one tiny shopfront later, we still
            laminate every croissant by hand, hold our ganache to the exact gram,
            and refuse to bake anything we wouldn't eat for breakfast ourselves.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4">
            {[
              { k: "Slow", l: "48-hour cold ferment" },
              { k: "Local", l: "Hudson Valley dairy" },
              { k: "Seasonal", l: "Menu shifts monthly" },
              { k: "Honest", l: "Real butter. Always." },
            ].map((b) => (
              <div key={b.l} className="glass rounded-2xl p-4">
                <div className="font-display text-lg text-gold-gradient">{b.k}</div>
                <div className="text-sm text-muted-foreground">{b.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from "motion/react";
import { useState } from "react";
import { Lightbox } from "./Lightbox";
import shop from "@/assets/gallery-shop.jpg";
import spread from "@/assets/gallery-spread.jpg";
import pour from "@/assets/gallery-pour.jpg";
import piping from "@/assets/gallery-piping.jpg";
import cake from "@/assets/hero-cake.jpg";
import macaron from "@/assets/menu-macaron.jpg";

const tiles = [
  { src: spread, alt: "Overhead spread of pastries", className: "md:col-span-2 md:row-span-2 aspect-square" },
  { src: shop, alt: "Inside the Velvet Crumbs shop", className: "aspect-[4/5]" },
  { src: pour, alt: "Chocolate ganache being poured", className: "aspect-[4/5]" },
  { src: piping, alt: "Hands piping buttercream", className: "aspect-[4/5]" },
  { src: macaron, alt: "Raspberry macarons close-up", className: "aspect-[4/5]" },
  { src: cake, alt: "Red velvet cake", className: "md:col-span-2 aspect-[2/1]" },
];

export function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const goPrev = () => setLightboxIndex((i) => (i === 0 ? tiles.length - 1 : i - 1));
  const goNext = () => setLightboxIndex((i) => (i === tiles.length - 1 ? 0 : i + 1));

  return (
    <section id="gallery" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">Gallery</p>
          <h2 className="mt-3 font-display text-5xl md:text-6xl leading-[0.95]">
            Moments from the <em className="italic text-gold-gradient not-italic">kitchen</em>.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {tiles.map((t, i) => (
            <motion.div
              key={t.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={`relative overflow-hidden rounded-2xl glass group ${t.className}`}
              onClick={() => openLightbox(i)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && openLightbox(i)}
            >
              <img
                src={t.src}
                alt={t.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110 cursor-zoom-in"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent opacity-0 group-hover:opacity-100 transition" />
            </motion.div>
          ))}
        </div>
      </div>

      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={tiles}
        currentIndex={lightboxIndex}
        onPrev={goPrev}
        onNext={goNext}
      />
    </section>
  );
}

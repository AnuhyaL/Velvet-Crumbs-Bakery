import { motion } from "motion/react";
import { useState } from "react";
import { Lightbox } from "./Lightbox";
import cookie from "@/assets/menu-cookie.jpg";
import croissant from "@/assets/menu-croissant.jpg";
import tart from "@/assets/menu-tart.jpg";
import mousse from "@/assets/menu-mousse.jpg";
import sourdough from "@/assets/menu-sourdough.jpg";
import macaron from "@/assets/menu-macaron.jpg";
import bun from "@/assets/menu-bun.jpg";

type Cat = "All" | "Cakes" | "Pastry" | "Bread" | "Petits Fours";

const items: { img: string; name: string; sub: string; price: string; cat: Exclude<Cat, "All"> }[] = [
  { img: tart, name: "Burnt Honey Tart", sub: "Sablé breton · torched honey · 24k gold", price: "$12", cat: "Cakes" },
  { img: mousse, name: "Passionfruit Cloud", sub: "Mirror glaze · vanilla genoise · passion curd", price: "$11", cat: "Cakes" },
  { img: croissant, name: "Rose Pistachio", sub: "81 layers · rose cream · raw pistachio", price: "$8", cat: "Pastry" },
  { img: bun, name: "Cardamom Morning Bun", sub: "Brown butter · pearl sugar · sea salt", price: "$7", cat: "Pastry" },
  { img: cookie, name: "Midnight Cocoa", sub: "Double chocolate · molten caramel · Maldon", price: "$6", cat: "Petits Fours" },
  { img: macaron, name: "Raspberry Rosé", sub: "French shell · rose ganache · fresh berry", price: "$4", cat: "Petits Fours" },
  { img: sourdough, name: "Country Sourdough", sub: "48-hour ferment · stone-milled flour · ember crust", price: "$9", cat: "Bread" },
];

const cats: Cat[] = ["All", "Cakes", "Pastry", "Bread", "Petits Fours"];

export function Menu() {
  const [active, setActive] = useState<Cat>("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<{ src: string; alt: string }>({ src: "", alt: "" });
  const filtered = active === "All" ? items : items.filter((i) => i.cat === active);

  const openLightbox = (item: typeof items[0]) => {
    setLightboxImg({ src: item.img, alt: item.name });
    setLightboxOpen(true);
  };

  return (
    <section id="menu" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">The Menu</p>
            <h2 className="mt-3 font-display text-5xl md:text-7xl max-w-2xl leading-[0.95]">
              Signature <em className="text-gold-gradient not-italic">bakes</em>, baked today.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm">
            Rotating weekly. Reserve the full collection or compose your own box of six.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-4 py-2 rounded-full text-sm transition ring-gold ${
                active === c
                  ? "bg-[var(--gradient-gold)] text-[var(--cocoa)] font-medium"
                  : "glass hover:bg-white/10 text-muted-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, i) => (
            <motion.article
              layout
              key={item.name}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (i % 6) * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group glass rounded-3xl overflow-hidden flex flex-col"
            >
              <div
                className="relative aspect-[4/5] overflow-hidden cursor-zoom-in"
                onClick={() => openLightbox(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && openLightbox(item)}
              >
                <img
                  src={item.img}
                  alt={item.name}
                  loading="lazy"
                  width={1024}
                  height={1280}
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent" />
                <span className="absolute top-4 right-4 glass-strong rounded-full px-3 py-1 text-sm font-medium text-gold-gradient">
                  {item.price}
                </span>
                <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.25em] text-cream/80">
                  {item.cat}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl">{item.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.sub}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={[lightboxImg]}
        currentIndex={0}
      />
    </section>
  );
}

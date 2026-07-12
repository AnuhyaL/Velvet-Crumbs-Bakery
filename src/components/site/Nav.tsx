import { motion } from "motion/react";

const links = [
  { href: "#menu", label: "Menu" },
  { href: "#story", label: "Story" },
  { href: "#gallery", label: "Gallery" },
  { href: "#visit", label: "Visit" },
];

export function Nav() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-1/2 z-50 -translate-x-1/2 w-[min(94%,1100px)]"
    >
      <div className="glass rounded-full px-5 py-3 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 ring-gold rounded-full" aria-label="Velvet Crumbs home">
          <span className="h-8 w-8 rounded-full bg-[var(--gradient-gold)] grid place-items-center text-[var(--cocoa)] font-display font-bold">V</span>
          <span className="font-display text-lg tracking-tight">Velvet Crumbs</span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-foreground transition-colors ring-gold rounded">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#visit"
          className="text-sm rounded-full px-4 py-2 bg-[var(--gradient-gold)] text-[var(--cocoa)] font-medium hover:opacity-90 transition ring-gold"
        >
          Order
        </a>
      </div>
    </motion.header>
  );
}

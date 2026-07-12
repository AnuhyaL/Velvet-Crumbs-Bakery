import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Menu } from "@/components/site/Menu";
import { Story } from "@/components/site/Story";
import { Gallery } from "@/components/site/Gallery";
import { Testimonials } from "@/components/site/Testimonials";
import { FAQ } from "@/components/site/FAQ";
import { Visit } from "@/components/site/Visit";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Velvet Crumbs — Small-batch patisserie in Brooklyn" },
      {
        name: "description",
        content:
          "Velvet Crumbs is a Brooklyn patisserie crafting small-batch cakes, hand-laminated viennoiseries, and seasonal confections. Slow-fermented, hand-finished, baked daily.",
      },
      { property: "og:title", content: "Velvet Crumbs — Decadence in every crumb" },
      {
        property: "og:description",
        content: "Small-batch cakes, viennoiseries, and confections — baked daily in Brooklyn.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <Nav />
      <Hero />
      <Menu />
      <Story />
      <Gallery />
      <Testimonials />
      <FAQ />
      <Visit />
    </main>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";

import { Architecture } from "@/components/product/Architecture";
import { EnterpriseGovernance } from "@/components/product/EnterpriseGovernance";
import { NvidiaShowcase } from "@/components/product/NvidiaShowcase";
import { ProductCTA } from "@/components/product/ProductCTA";
import { ProductHero } from "@/components/product/ProductHero";
import { TechnicalFoundation } from "@/components/product/TechnicalFoundation";

export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title: "Product & Technology — Zensvora" },
      {
        name: "description",
        content:
          "The technical foundation behind Zensvora, its application architecture and a showcase of the edge AI technologies shaping connected infrastructure.",
      },
      { property: "og:title", content: "Product & Technology — Zensvora" },
      {
        property: "og:description",
        content:
          "Explore Zensvora's architecture, governance features and the edge intelligence technology ecosystem.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Product,
});

function Product() {
  return (
    <motion.main initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <ProductHero />
      <TechnicalFoundation />
      <NvidiaShowcase />
      <Architecture />
      <EnterpriseGovernance />
      <ProductCTA />
    </motion.main>
  );
}

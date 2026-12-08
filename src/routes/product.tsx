import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";

import { Architecture } from "@/components/product/Architecture";
import { EnterpriseGovernance } from "@/components/product/EnterpriseGovernance";
import { NvidiaShowcase } from "@/components/product/NvidiaShowcase";
import { ProductCTA } from "@/components/product/ProductCTA";
import { ProductHero } from "@/components/product/ProductHero";
import { Roadmap } from "@/components/product/Roadmap";
import { TechnicalFoundation } from "@/components/product/TechnicalFoundation";

export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title: "Zensvora Sentinel — Connected Operations Intelligence" },
      {
        name: "description",
        content:
          "Meet Zensvora Sentinel: organize connected assets, sensor histories and anomaly investigations in one operational workspace.",
      },
      { property: "og:title", content: "Zensvora Sentinel — Connected Operations Intelligence" },
      {
        property: "og:description",
        content:
          "A clearer way to manage connected devices, sensor records and operational investigations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Product,
});

function Product() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <ProductHero />
      <TechnicalFoundation />
      <Architecture />
      <EnterpriseGovernance />
      <Roadmap />
      <NvidiaShowcase />
      <ProductCTA />
    </motion.main>
  );
}

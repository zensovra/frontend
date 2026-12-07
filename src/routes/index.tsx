import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";

import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { FAQ } from "@/components/home/FAQ";
import { Features } from "@/components/home/Features";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Industries } from "@/components/home/Industries";
import { PlatformOverview } from "@/components/home/PlatformOverview";
import { Pricing } from "@/components/home/Pricing";
import { Testimonials } from "@/components/home/Testimonials";
import { Ticker } from "@/components/home/Ticker";
import { WhyZensvora } from "@/components/home/WhyZensvora";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zensvora — IoT Device Intelligence & Anomaly Management" },
      {
        name: "description",
        content:
          "Manage connected devices, organize sensor records and coordinate anomaly investigations in one centralized IoT intelligence platform.",
      },
      { property: "og:title", content: "Zensvora — IoT Device Intelligence & Anomaly Management" },
      {
        property: "og:description",
        content:
          "One structured home for your connected devices, sensor records and anomaly investigations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
      <Hero />
      <Ticker />
      <PlatformOverview />
      <Features />
      <HowItWorks />
      <Industries />
      <WhyZensvora />
      <Pricing />
      <About />
      <FAQ />
      <Testimonials />
      <Contact />
    </motion.main>
  );
}

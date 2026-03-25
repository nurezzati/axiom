"use client";
import React, { useState } from "react";

// Component 1 - SplineScene hero
import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";

// Component 2 - Evervault Card
import { EvervaultCard, Icon } from "@/components/ui/evervault-card";

// Component 3 - Feature108
import { Feature108 } from "@/components/blocks/shadcnblocks-com-feature108";

// Component 4 - LogoCloud
import { LogoCloud } from "@/components/ui/logo-cloud-2";

// Component 5 - Testimonials
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";
import { motion } from "motion/react";

// Component 6 - WorldMap
import { WorldMap } from "@/components/ui/world-map";

// Component 7 - Pricing
import ExampleComp from "@/components/ui/pricing-card";

// Component 8 - FAQs
import { FaqsSection } from "@/components/ui/faqs-1";

// Component 9 - Navbar
import { Navbar1 } from "@/components/ui/navbar-1";

// Component 10 - Footer
import { Footerdemo } from "@/components/ui/footer-section";

// Testimonials data
const testimonials = [
  { text: "AXIOM-1 reduced our assembly line error rate by 94%. We deployed 12 units across two shifts and have not looked back.", image: "https://randomuser.me/api/portraits/men/11.jpg", name: "Dato' Ahmad Fauzi", role: "VP Operations, Proton" },
  { text: "Deployment was seamless. AXIOM Robotics' team in Cyberjaya had us fully operational within a week. Truly impressive.", image: "https://randomuser.me/api/portraits/women/21.jpg", name: "Nurul Aina Hassan", role: "Head of Automation, Top Glove" },
  { text: "The ROI was visible within three months. AXIOM-1 works through night shifts without fatigue — it's remarkable.", image: "https://randomuser.me/api/portraits/men/32.jpg", name: "Rajesh Nair", role: "Director, Gamuda Engineering" },
  { text: "We deployed AXIOM-1 in confined spaces our workers simply couldn't enter safely. It has transformed our HSE record.", image: "https://randomuser.me/api/portraits/women/44.jpg", name: "Siti Hajar Azman", role: "HSE Manager, Petronas" },
  { text: "Our warehouse throughput increased by 180% after deploying 20 units. Best investment decision we've made this decade.", image: "https://randomuser.me/api/portraits/men/55.jpg", name: "Wong Chee Keong", role: "CEO, Pos Logistics Malaysia" },
  { text: "The support from AXIOM's team is world-class. Any issue is resolved within hours. We feel like true partners.", image: "https://randomuser.me/api/portraits/women/62.jpg", name: "Farah Azizan", role: "CTO, Sunway Digital" },
  { text: "Precision is everything in our QC line. AXIOM-1 operates at 0.1mm accuracy. Our defect rate is near zero now.", image: "https://randomuser.me/api/portraits/men/73.jpg", name: "Mohamad Hafiz", role: "QC Lead, HeiTech Padu" },
  { text: "AXIOM-1 integrated alongside our human team from day one. Minimal retraining, maximum output. Exceptional engineering.", image: "https://randomuser.me/api/portraits/women/84.jpg", name: "Priya Subramaniam", role: "Plant Manager, IHH Healthcare" },
  { text: "We started with 5 units. We're now scaling to 50. That tells you everything you need to know about AXIOM-1.", image: "https://randomuser.me/api/portraits/men/91.jpg", name: "Azwan Razali", role: "COO, DHL Supply Chain Malaysia" },
];
const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Component 9: Navbar */}
      <Navbar1 />

      {/* Component 1: Spline 3D Hero — full screen, navbar floats on top */}
      <section className="relative w-full h-screen min-h-screen bg-black/[0.96] overflow-hidden">
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />
        <div className="flex h-full">
          <div className="flex-1 px-8 md:px-16 relative z-10 flex flex-col justify-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
              Meet AXIOM-1
            </h1>
            <p className="mt-4 text-neutral-300 max-w-lg text-lg">
              Malaysia's first humanoid robot — engineered for the factory floor, built for tomorrow.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <a href="#" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-colors">
                Pre-Order Now
              </a>
              <a href="#" className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-neutral-300 border border-neutral-600 rounded-full hover:border-neutral-400 transition-colors">
                View Specs →
              </a>
            </div>
          </div>
          <div className="flex-1 relative">
            <SplineScene scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode" className="w-full h-full" />
          </div>
        </div>
      </section>

      {/* Component 2: Evervault Cards — 3 robot features */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Built different. By design.</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Three engineering pillars that set AXIOM-1 apart from every other robot on the market.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Card 1: Precision */}
            <div className="border border-border flex flex-col items-start p-4 relative h-[26rem]">
              <Icon className="absolute h-6 w-6 -top-3 -left-3 text-foreground" />
              <Icon className="absolute h-6 w-6 -bottom-3 -left-3 text-foreground" />
              <Icon className="absolute h-6 w-6 -top-3 -right-3 text-foreground" />
              <Icon className="absolute h-6 w-6 -bottom-3 -right-3 text-foreground" />
              <EvervaultCard text="0.1mm" />
              <h3 className="text-foreground mt-4 text-base font-semibold">Sub-millimetre Precision</h3>
              <p className="text-sm text-muted-foreground mt-1 font-light">
                0.1mm positional accuracy on every axis — handling microelectronics and surgical components with zero margin for error.
              </p>
            </div>

            {/* Card 2: Endurance */}
            <div className="border border-border flex flex-col items-start p-4 relative h-[26rem]">
              <Icon className="absolute h-6 w-6 -top-3 -left-3 text-foreground" />
              <Icon className="absolute h-6 w-6 -bottom-3 -left-3 text-foreground" />
              <Icon className="absolute h-6 w-6 -top-3 -right-3 text-foreground" />
              <Icon className="absolute h-6 w-6 -bottom-3 -right-3 text-foreground" />
              <EvervaultCard text="8hrs" />
              <h3 className="text-foreground mt-4 text-base font-semibold">8-Hour Continuous Runtime</h3>
              <p className="text-sm text-muted-foreground mt-1 font-light">
                Hot-swappable battery packs enable truly 24/7 operation. No downtime, no fatigue — just consistent output across every shift.
              </p>
            </div>

            {/* Card 3: Safety */}
            <div className="border border-border flex flex-col items-start p-4 relative h-[26rem]">
              <Icon className="absolute h-6 w-6 -top-3 -left-3 text-foreground" />
              <Icon className="absolute h-6 w-6 -bottom-3 -left-3 text-foreground" />
              <Icon className="absolute h-6 w-6 -top-3 -right-3 text-foreground" />
              <Icon className="absolute h-6 w-6 -bottom-3 -right-3 text-foreground" />
              <EvervaultCard text="ISO" />
              <h3 className="text-foreground mt-4 text-base font-semibold">Certified Safe for Human Collaboration</h3>
              <p className="text-sm text-muted-foreground mt-1 font-light">
                ISO/TS 15066 & DOSH Malaysia certified. 360° LiDAR detects human presence and halts within 80ms
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Component 3: Feature108 */}
      <section>
        <Feature108 />
      </section>

      {/* Component 4: Logo Cloud */}
      <section className="py-20 px-4">
        <div className="relative mx-auto grid max-w-3xl">
          <h2 className="mb-6 text-center font-bold text-3xl md:text-4xl text-foreground tracking-tight">
            Backed by world-class <span className="text-muted-foreground">technology partners.</span>
          </h2>
          <LogoCloud />
        </div>
      </section>

      {/* Component 5: Testimonials */}
      <section className="bg-background py-20 relative">
        <div className="container z-10 mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center max-w-[540px] mx-auto"
          >
            <div className="flex justify-center">
              <div className="border border-border py-1 px-4 rounded-full text-sm text-muted-foreground">Testimonials</div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-5">
              What our clients say
            </h2>
            <p className="text-center mt-5 text-muted-foreground">Hear directly from Malaysian industry leaders deploying AXIOM-1 at scale.</p>
          </motion.div>
          <div className="flex justify-center gap-6 mt-10 max-h-[740px] overflow-hidden">
            <TestimonialsColumn testimonials={firstColumn} duration={15} />
            <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
            <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
          </div>
        </div>
      </section>

      {/* Component 6: World Map */}
      <section className="py-20 bg-black w-full">
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-bold text-3xl md:text-4xl text-foreground">
            Deployed Across{" "}
            <span className="text-muted-foreground">Southeast Asia</span>
          </p>
          <p className="text-sm md:text-lg text-muted-foreground max-w-2xl mx-auto py-4">
            From Cyberjaya to Singapore, Bangkok to Jakarta — AXIOM-1 is reshaping industry across the region.
          </p>
        </div>
        <WorldMap
          dots={[
            { start: { lat: 3.139, lng: 101.687 }, end: { lat: 1.3521, lng: 103.8198 } },
            { start: { lat: 3.139, lng: 101.687 }, end: { lat: 13.7563, lng: 100.5018 } },
            { start: { lat: 3.139, lng: 101.687 }, end: { lat: -6.2088, lng: 106.8456 } },
            { start: { lat: 3.139, lng: 101.687 }, end: { lat: 35.6762, lng: 139.6503 } },
            { start: { lat: 3.139, lng: 101.687 }, end: { lat: 25.2048, lng: 55.2708 } },
            { start: { lat: 3.139, lng: 101.687 }, end: { lat: 37.5665, lng: 126.978 } },
          ]}
        />
      </section>

      {/* Component 7: Pricing */}
      <section>
        <ExampleComp />
      </section>

      {/* Component 8: FAQs */}
      <section className="py-20">
        <FaqsSection />
      </section>

      {/* Component 10: Footer */}
      <Footerdemo />

    </main>
  );
}

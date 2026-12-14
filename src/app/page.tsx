import Link from "next/link";
import type { Metadata } from "next";
import { TransportGallery } from "@/components/TransportGallery";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import {
  Introduction,
  DealerStory,
  Process,
  Questions,
  QuoteSection,
} from "@/components/TransportStory";
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "Nationwide Car Shipping & Auto Transport | Ark Auto Logistics",
  description: "Request a car shipping quote for open, enclosed, dealer or auction transport. Ark Auto Logistics coordinates vehicle pickup and delivery across the United States.",
};

export default function Home() {
  return (
    <div className="ark-redesign">
      <Hero />
      <Introduction />
      <div className="ark-trust-strip">
        <span>NATIONWIDE TRANSPORT</span>
        <b>•</b>
        <span>INSURED CARRIERS</span>
        <b>•</b>
        <span>OPEN &amp; ENCLOSED</span>
        <b>•</b>
        <span>DEDICATED SUPPORT</span>
      </div>
      <Services />
      <section aria-labelledby="florida-service" className="bg-ark-bg py-10 text-white">
        <div className="ark-container flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="ark-eyebrow">Featured service area</p>
            <h2 id="florida-service">Shipping to or from Florida?</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link className="ark-button" href="/florida-car-shipping">Explore Florida car shipping</Link>
            <Link className="ark-button ark-button-outline" href="/car-shipping">Browse all 50 states</Link>
          </div>
        </div>
      </section>
      <TransportGallery />
      <DealerStory />
      <Process />
      <div className="ark-testimonials">
        <Testimonials />
      </div>
      <Questions />
      <QuoteSection />
    </div>
  );
}

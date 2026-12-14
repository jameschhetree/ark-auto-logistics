import type { Metadata } from "next";
import Link from "next/link";
import { stateHub, statePath, stateShipping } from "@/lib/state-shipping";

export const metadata: Metadata = {
  title: "Car Shipping by State | Ark Auto Logistics",
  description: "Browse vehicle shipping guides for all 50 states. Find pickup tips, plan a route, and ask Ark Auto Logistics for a car shipping quote.",
  alternates: { canonical: stateHub },
  openGraph: { title: "Car Shipping by State | Ark Auto Logistics", url: stateHub, type: "website" },
};

const regions = ["South", "Northeast", "Midwest", "West"];

export default function StateDirectory() {
  return (
    <div className="ark-redesign">
      <section className="bg-ark-bg pt-32 pb-16 text-white sm:pt-44 sm:pb-24">
        <div className="ark-container">
          <p className="ark-eyebrow">Ark Auto Logistics · Shipping guides</p>
          <h1 className="mt-4 text-5xl leading-none sm:text-7xl">Car shipping by state</h1>
          <p className="mt-6 max-w-2xl text-lg text-ark-muted">Choose your pickup or delivery state for local loading tips and what to include in your quote. For Alaska and Hawaii, confirm route availability and any water leg separately before booking.</p>
          <nav aria-label="Skip to a region" className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {regions.map((region) => <a key={region} className="underline underline-offset-4" href={"#" + region.toLowerCase()}>{region}</a>)}
          </nav>
        </div>
      </section>
      <div className="bg-[#f5f1ec] py-14 sm:py-20">
        <div className="ark-container grid gap-12 sm:grid-cols-2">
          {regions.map((region) => (
            <section key={region} id={region.toLowerCase()} className="scroll-mt-28" aria-label={region}>
              <h2 className="mb-5">{region}</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {stateShipping.filter((state) => state.region === region).map((state) => (
                  <li key={state.slug}><Link className="block rounded-sm border border-black/20 px-3 py-3 font-semibold hover:underline" href={statePath(state)}>{state.name}</Link></li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

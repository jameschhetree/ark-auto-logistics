import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { stateHub, statePath, stateShipping } from "@/lib/state-shipping";

type Props = { params: Promise<{ state: string }> };
const getState = (slug: string) => stateShipping.find((entry) => entry.slug === slug && !entry.existing);
const features: Record<string, {href: string; label: string}[]> = {
  georgia: [{href: "/florida-car-shipping/atlanta", label: "Atlanta car shipping"}, {href: "/florida-car-shipping/florida-to-georgia", label: "Florida and Georgia shipping"}],
  maryland: [{href: "/florida-car-shipping/florida-to-maryland", label: "Florida and Maryland shipping"}],
  texas: [{href: "/florida-car-shipping/dallas", label: "Dallas car shipping"}, {href: "/florida-car-shipping/houston", label: "Houston car shipping"}, {href: "/florida-car-shipping/laredo", label: "Laredo car shipping"}],
};

export const dynamicParams = false;
export function generateStaticParams() {
  return stateShipping.filter((entry) => !entry.existing).map((entry) => ({ state: entry.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = getState((await params).state);
  if (!entry) notFound();
  const title = `${entry.name} Car Shipping & Auto Transport | Ark Auto Logistics`;
  const description = `Planning vehicle transport to or from ${entry.name}? ${entry.heading}. Check pickup details and request a quote for your route.`;
  const url = statePath(entry);
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "website" } };
}

export default async function StateGuide({ params }: Props) {
  const entry = getState((await params).state);
  if (!entry) notFound();
  const marine = entry.slug === "alaska" || entry.slug === "hawaii";
  const related = features[entry.slug] ?? (entry.region === "Midwest" ? [{href: "/florida-car-shipping/florida-to-midwest", label: "Florida and the Midwest shipping guide"}] : []);
  return (
    <div className="ark-redesign">
      <section className="bg-ark-bg pt-32 pb-16 text-white sm:pt-44 sm:pb-24">
        <div className="ark-container">
          <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap gap-x-2 text-sm text-ark-muted">
            <Link href={stateHub} className="underline underline-offset-4">All states</Link>
            <span aria-hidden="true">/</span><span aria-current="page">{entry.name}</span>
          </nav>
          <p className="ark-eyebrow">Vehicle pickup and delivery guide</p>
          <h1 className="mt-4 text-5xl leading-none sm:text-7xl">{entry.name} car shipping</h1>
          <p className="mt-6 max-w-2xl text-lg text-ark-muted">{marine ? "Ask Ark to confirm route availability and the scope of any water leg before booking." : `Get a route-specific quote for vehicle transport to or from ${entry.name}. Share your ZIP codes, vehicle details and preferred pickup window.`}</p>
          <p className="mt-3 text-sm text-ark-muted">Common locations to specify: {entry.examples}.</p>
          <Link className="ark-button mt-8" href="/#quote">{marine ? "Ask about your route" : "Get a free quote"}</Link>
        </div>
      </section>
      <section className="bg-[#f5f1ec] py-14 sm:py-20" aria-labelledby="state-approach">
        <div className="ark-container">
          <h2 id="state-approach">{entry.heading}</h2>
          <p className="mt-5 max-w-3xl leading-relaxed">{entry.details}</p>
          <p className="mt-4 max-w-3xl leading-relaxed">{entry.tip}</p>
        </div>
      </section>
      {!marine ? (
        <section className="bg-white py-14" aria-labelledby="state-quote">
          <div className="ark-container">
            <h2 id="state-quote">What to share for a quote</h2>
            <ul className="mt-5 max-w-3xl list-disc space-y-3 pl-5">
              <li>Pickup and delivery ZIP codes, plus gate or loading restrictions.</li>
              <li>Year, make, model and whether it runs, steers and brakes.</li>
              <li>Pickup window and any preference for open or enclosed transport.</li>
            </ul>
            <Link href="/#quote" className="ark-button mt-6">Request a quote</Link>
          </div>
        </section>
      ) : null}
      <section className="bg-[#f5f1ec] py-12" aria-labelledby="explore-state">
        <div className="ark-container">
          <h2 id="explore-state">Explore more shipping guides</h2>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
            {related.map(({href, label}) => <li key={href}><Link href={href} className="underline underline-offset-4">{label}</Link></li>)}
            <li><Link href={stateHub + "#" + entry.region.toLowerCase()} className="underline underline-offset-4">{entry.region} states</Link></li>
            <li><Link href={stateHub} className="underline underline-offset-4">All 50 states</Link></li>
          </ul>
        </div>
      </section>
    </div>
  );
}

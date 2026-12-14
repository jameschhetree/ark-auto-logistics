import type { Metadata } from "next";
import Link from "next/link";
import { areas, shippingBase } from "@/lib/florida-shipping-areas";

const title = "Florida Car Shipping & Auto Transport | Ark Auto Logistics";
const description = "Shipping a car to or from Florida? Compare open and enclosed auto transport, plan your pickup, and request a free quote from Ark Auto Logistics.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/florida-car-shipping" },
  openGraph: { title, description, url: "/florida-car-shipping", type: "website" },
};

const questions = [
  {
    question: "Can I ship a car to Florida and back later?",
    answer: "Yes. Request a quote for each direction. The best pickup window and the available transport options can be different for the return trip.",
  },
  {
    question: "What affects the cost of shipping a car to or from Florida?",
    answer: "The pickup and delivery ZIP codes, vehicle size, whether the car runs, transport type and flexibility on pickup dates all affect the quote. Share those details to get pricing for your move.",
  },
  {
    question: "What if a truck cannot reach my Florida address?",
    answer: "Some gated communities, narrow streets and condo properties cannot accommodate a large carrier. The carrier can coordinate a nearby meeting point where loading is permitted and safe.",
  },
  {
    question: "Can Ark coordinate a Florida auction pickup?",
    answer: "Ark coordinates auction pickups and dealer inventory transfers. Share the auction name, the vehicle’s location and release timing, and whether it can run, steer and brake.",
  },
];

export default function FloridaCarShipping() {
  return (
    <div className="ark-redesign">
      <section className="bg-ark-bg pt-32 pb-16 text-white sm:pt-44 sm:pb-24">
        <div className="ark-container">
          <nav aria-label="Breadcrumb" className="mb-7 text-sm text-ark-muted">
            <Link className="underline underline-offset-4" href="/">Home</Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">Florida car shipping</span>
          </nav>
          <p className="ark-eyebrow">Ark Auto Logistics · Service areas</p>
          <h1 className="mt-4 max-w-4xl text-5xl leading-none sm:text-7xl">Florida car shipping</h1>
          <p className="mt-6 max-w-2xl text-lg text-ark-muted">
            Moving a car to or from Florida? Ark coordinates open and enclosed vehicle transport for relocations, seasonal moves, dealerships and auction buyers. Share both ZIP codes to confirm your route and get a free quote.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="ark-button" href="/#quote">Get a free quote</Link>
            <a className="ark-button ark-button-outline" href="tel:3014078822">Call (301) 407-8822</a>
            <Link className="ark-button ark-button-outline" href="/car-shipping">Browse all 50 states</Link>
          </div>
        </div>
      </section>
      <section id="priority-markets" aria-labelledby="priority-title" className="bg-white py-14 sm:py-20">
        <div className="ark-container">
          <p className="ark-eyebrow">Featured service areas</p>
          <h2 id="priority-title">Find your car shipping market</h2>
          <p className="mt-4 max-w-2xl">Get pickup and delivery tips for the cities and regions Ark is focusing on, then request a quote for your exact route.</p>
          <div className="mt-8 grid gap-7 sm:grid-cols-2">
            {[
              { label: "Florida", guides: areas.filter((area) => area.priority && area.state === "Florida") },
              { label: "Georgia, Texas & Ohio", guides: areas.filter((area) => area.priority && area.state !== "Florida") },
            ].map(({ label, guides }) => (
              <div key={label} className="border-t border-black/20 pt-5">
                <h3>{label}</h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {guides.map((area) => <li key={area.slug}><Link className="block rounded-sm border border-black/20 px-3 py-3 font-semibold hover:underline" href={shippingBase + "/" + area.slug}>{area.name}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section aria-labelledby="florida-options" className="bg-[#f5f1ec] py-14 sm:py-20">
        <div className="ark-container">
          <h2 id="florida-options">Choose how to ship</h2>
          <div className="mt-8 grid gap-7 sm:grid-cols-2">
            <div className="border-t border-black/20 pt-5">
              <h3>Open auto transport</h3>
              <p className="mt-3">A practical option for most daily drivers, SUVs and pickup trucks. The vehicle travels on an open carrier and is exposed to weather and road conditions.</p>
            </div>
            <div className="border-t border-black/20 pt-5">
              <h3>Enclosed auto transport</h3>
              <p className="mt-3">A covered trailer gives classic, luxury and specialty vehicles extra protection in transit. Mention low ground clearance or other loading needs when you request a quote.</p>
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="florida-plan" className="bg-white py-14 sm:py-20">
        <div className="ark-container">
          <h2 id="florida-plan">Plan your Florida pickup</h2>
          <ul className="mt-5 max-w-3xl list-disc space-y-3 pl-5">
            <li><strong>Use ZIP codes, not just city names.</strong> Miami, Orlando, Tampa and Jacksonville cover broad areas. The specific pickup and delivery ZIPs help confirm the route.</li>
            <li><strong>Flag access restrictions.</strong> Let Ark know about gates, condo rules, narrow streets or a scheduled auction release.</li>
            <li><strong>Share a pickup window.</strong> If your move falls around a holiday or the start of snowbird season, give as much flexibility as your plans allow.</li>
          </ul>
        </div>
      </section>
      <section aria-labelledby="daytona-area" className="bg-white py-14 sm:py-20">
        <div className="ark-container">
          <p className="ark-eyebrow">More Florida guides</p>
          <h2 id="daytona-area">Local pickup and delivery guides</h2>
          <p className="mt-3 max-w-2xl">Find pickup and delivery guides for individual Florida cities and counties.</p>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {areas.filter((area) => area.name === area.county).map((entry) => entry.name).sort((a, b) => {
              const order = ["Volusia County", "Flagler County"];
              return (order.includes(a) ? order.indexOf(a) : 2) - (order.includes(b) ? order.indexOf(b) : 2) || a.localeCompare(b);
            }).map((county) => {
              const overview = areas.find((area) => area.name === county);
              return (
                <div key={county} className="border-t border-black/20 pt-5">
                  <h3>{overview ? <Link href={shippingBase + "/" + overview.slug} className="underline underline-offset-4">{county}</Link> : county}</h3>
                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
                    {areas.filter((area) => area.county === county && area.name !== county).map((area) => (
                      <li key={area.slug}><Link href={shippingBase + "/" + area.slug} className="underline underline-offset-4 hover:text-ark-red">{area.name}</Link></li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section id="interstate-routes" aria-labelledby="interstate-title" className="bg-ark-bg py-14 sm:py-20 text-white">
        <div className="ark-container">
          <p className="ark-eyebrow">Beyond Florida</p>
          <h2 id="interstate-title">Interstate car shipping</h2>
          <p className="mt-4 max-w-2xl text-ark-muted">Moving in either direction? Compare handoff details and what to include in a route-specific quote.</p>
          <ul className="mt-7 grid gap-4 sm:grid-cols-3">
            {areas.filter((area) => area.county === "Interstate routes").map((area) => (
              <li key={area.slug}><Link className="block border border-ark-border p-4 font-semibold underline underline-offset-4" href={shippingBase + "/" + area.slug}>{area.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="florida-faq" className="bg-[#f5f1ec] py-14 sm:py-20">
        <div className="ark-container">
          <h2 id="florida-faq">Florida car shipping FAQs</h2>
          <dl className="mt-7 max-w-3xl">
            {questions.map(({ question, answer }) => (
              <div key={question} className="border-t border-black/20 py-5">
                <dt className="text-lg font-bold">{question}</dt>
                <dd className="mt-2">{answer}</dd>
              </div>
            ))}
          </dl>
          <Link className="ark-button mt-5" href="/#quote">Request a Florida shipping quote</Link>
        </div>
      </section>
    </div>
  );
}

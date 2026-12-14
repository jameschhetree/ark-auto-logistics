import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { areas, shippingBase } from "@/lib/florida-shipping-areas";

type Props = { params: Promise<{ area: string }> };
const getArea = (slug: string) => areas.find((area) => area.slug === slug);

export const dynamicParams = false;
export function generateStaticParams() {
  return areas.map(({ slug }) => ({ area: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const area = getArea((await params).area);
  if (!area) notFound();
  const title = `${area.name} Car Shipping | Ark Auto Logistics`;
  const place = area.state === area.name ? area.name : `${area.name}, ${area.state ?? "Florida"}`;
  const description = area.county === "Interstate routes"
    ? `Shipping a car between ${area.name.replace(" to ", " and ")}? See pickup tips for both directions and request a vehicle transport quote.`
    : `Shipping a car to or from ${place}? ${area.headline}. See local pickup tips and request a vehicle transport quote.`;
  const url = `${shippingBase}/${area.slug}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "website" } };
}

export default async function LocalShippingPage({ params }: Props) {
  const area = getArea((await params).area);
  if (!area) notFound();
  const isRoute = area.county === "Interstate routes";
  const place = area.state === area.name ? area.name : `${area.name}, ${area.state ?? "Florida"}`;
  const isCounty = !area.priority && area.name === area.county;
  const county = areas.find((candidate) => candidate.name === area.county);
  const specific: Record<string, string[]> = {
    "florida-to-georgia": ["atlanta", "florida-to-maryland", "florida-to-midwest"],
    "florida-to-midwest": ["ohio", "florida-to-georgia", "florida-to-maryland"],
    atlanta: ["florida-to-georgia", "orlando", "tampa"],
    ohio: ["florida-to-midwest", "tampa", "orlando"],
    dallas: ["houston", "laredo", "orlando"],
    houston: ["dallas", "laredo", "miami"],
    laredo: ["dallas", "houston", "tampa"],
    miami: ["fort-lauderdale", "florida-to-georgia", "florida-to-maryland"],
    "fort-lauderdale": ["miami", "orlando", "florida-to-maryland"],
    tampa: ["orlando", "florida-to-georgia", "florida-to-midwest"],
    orlando: ["tampa", "miami", "florida-to-georgia"],
  };
  const selected = specific[area.slug];
  const related = selected
    ? selected.flatMap((slug) => areas.filter((candidate) => candidate.slug === slug))
    : areas.filter((candidate) => candidate.county === area.county && candidate.slug !== area.slug && candidate.name !== area.county);
  const marketsHeading = isRoute || area.priority ? "Related shipping guides" : isCounty ? "City pickup guides" : "Nearby pickup guides";
  return (
    <div className="ark-redesign">
      <section className="bg-ark-bg pt-32 pb-16 text-white sm:pt-44 sm:pb-24">
        <div className="ark-container">
          <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap gap-x-2 text-sm text-ark-muted">
            <Link href={shippingBase} className="underline underline-offset-4">Florida car shipping</Link>
            {!isCounty && county ? <>
              <span aria-hidden="true">/</span>
              <Link href={shippingBase + "/" + county.slug} className="underline underline-offset-4">{county.name}</Link>
            </> : null}
            <span aria-hidden="true">/</span>
            <span aria-current="page">{area.name}</span>
          </nav>
          <p className="ark-eyebrow">Ark Auto Logistics · {isRoute ? "Interstate car shipping" : "Florida pickup and delivery"}</p>
          <h1 className="mt-4 max-w-4xl text-5xl leading-none sm:text-7xl">{area.name} car shipping</h1>
          <p className="mt-6 max-w-2xl text-lg text-ark-muted">{isRoute ? `Ark coordinates open and enclosed vehicle transport between ${area.name.replace(" to ", " and ")}. Send your two ZIP codes and vehicle details for a route-specific quote.` : `Ark coordinates open and enclosed vehicle transport to and from ${place}. Send your two ZIP codes and vehicle details for a route-specific quote.`}</p>
          <Link className="ark-button mt-8" href="/#quote">Get a free quote ↗</Link>
        </div>
      </section>
      <section className="bg-[#f5f1ec] py-14 sm:py-20" aria-labelledby="pickup-tips">
        <div className="ark-container">
          <h2 id="pickup-tips">{area.headline}</h2>
          <p className="mt-5 max-w-3xl leading-relaxed">{area.intro}</p>
          <div className="mt-8 grid gap-7 sm:grid-cols-2">
            {area.tips.map((tip) => (
              <div key={tip.title} className="border-t border-black/20 pt-5">
                <h3>{tip.title}</h3>
                <p className="mt-3 leading-relaxed">{tip.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white py-14 sm:py-20" aria-labelledby="local-question">
        <div className="ark-container">
          <h2 id="local-question">{area.question}</h2>
          <p className="mt-5 max-w-3xl leading-relaxed">{area.answer}</p>
          <p className="mt-5"><Link href={shippingBase + "#florida-options"} className="underline underline-offset-4">Compare open and enclosed transport</Link></p>
        </div>
      </section>
      <section className="bg-[#f5f1ec] py-14" aria-labelledby="nearby">
        <div className="ark-container">
          <h2 id="nearby">{marketsHeading}</h2>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
            {(isCounty ? related : related.slice(0, 4)).map((item) => <li key={item.slug}><Link href={shippingBase + "/" + item.slug} className="underline underline-offset-4">{item.name}</Link></li>)}
          </ul>
        </div>
      </section>
    </div>
  );
}

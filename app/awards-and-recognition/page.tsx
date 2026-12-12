import type { Metadata } from "next";
import Link from "next/link";
import { AWARDS_PATH, KINGO_RECOGNITIONS } from "../recognitions";

export const metadata: Metadata = {
  title: "Awards & Recognition",
  description: "Third-party recognition of Kingo Services Heating and Cooling, with dates, categories, and issuer links.",
  alternates: { canonical: AWARDS_PATH },
};

export default function Page() {
  return (
    <div className="services-page">
      <section className="home-section services-hero" aria-labelledby="recognition-title">
        <div>
          <p className="eyebrow">Kingo Services Heating and Cooling</p>
          <h1 id="recognition-title">Awards &amp; Recognition</h1>
          <p className="hero-text">
            Recognition from outside organizations, with the dates, scope, and sources so you can check it for yourself.
          </p>
        </div>
      </section>

      <section className="home-section" aria-labelledby="recognition-list">
        <div className="section-heading">
          <h2 id="recognition-list">Third-party recognition</h2>
        </div>
        <div className="service-grid">
          {KINGO_RECOGNITIONS.map((recognition) => (
            <article className="split-card" key={recognition.id} id={recognition.id}>
              <p className="eyebrow">{recognition.issuer} · <time dateTime={recognition.date}>{recognition.dateLabel}</time></p>
              <h3>{recognition.title}</h3>
              <p>{recognition.description}</p>
              <p>{recognition.scope}</p>
              <a href={recognition.sourceUrl}>{recognition.sourceLabel}</a>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section split-section" aria-label="Explore Kingo">
        <div className="split-card">
          <h2>About Kingo</h2>
          <p>Learn about our company and how we document our work.</p>
          <Link href="/about/">About Kingo Services</Link>
        </div>
        <div className="split-card">
          <h2>Splendora HVAC service</h2>
          <p>See the heating and cooling services we provide in Splendora.</p>
          <Link href="/service-area/splendora/">Splendora service area</Link>
        </div>
      </section>
    </div>
  );
}

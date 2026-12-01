import type { Metadata } from "next";
import Link from "next/link";
import { BOOKING_URL, PHONE_HREF } from "../../cta-links";

const title = "Can a Dirty AC Coil Affect Your Furnace?";
const description = "A dirty indoor AC coil can restrict airflow during heating as well as cooling. Learn why it happens and what else can cause weak airflow.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://www.mykingoservice.com/hvac-how-to/dirty-indoor-coil-furnace-airflow/",
  },
};

export default function IndoorCoilAirflowGuide() {
  return (
    <article className="services-page">
      <header className="home-section services-hero">
        <div>
          <p className="eyebrow">Kingo HVAC basics</p>
          <h1>{title}</h1>
          <p className="hero-text">
            Yes, if your furnace blower pushes air through the indoor AC coil.
            Dust and debris on the coil can make it harder for air to pass through,
            even when the air conditioner is off.
          </p>
        </div>
      </header>
      <section className="home-section">
        <div className="section-heading">
          <h2>Why the indoor coil matters in winter</h2>
          <p>
            In many ducted systems with a furnace and central AC, the furnace
            and air conditioner share a blower and ductwork. The coil cools the
            air in summer. In winter it does not provide heat, but warm air
            still passes through it in this setup.
          </p>
          <Link href="/video-pins/one-indoor-blower-two-modes/" className="underline">
            Watch the related Kingo explainer: One Indoor Blower, Two Modes
          </Link>
        </div>
      </section>
      <section className="home-section">
        <div className="section-heading">
          <h2>Weak airflow does not tell you which part is at fault</h2>
          <p>
            A dirty filter, a blocked return grille, a duct restriction, or a
            blower problem can also reduce airflow. Note whether airflow is weak
            at one vent or throughout the home, and whether it happens in heating,
            cooling, or both. That helps a technician decide what to check first.
          </p>
          <p>
            For background, see the{" "}
            <a className="underline" href="https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/measure_guide_air_cond_diagnostics.pdf#page=17">
              U.S. Department of Energy guide to airflow restrictions
            </a>.
          </p>
        </div>
      </section>
      <section className="final-cta">
        <p className="eyebrow">Kingo Services Heating and Cooling</p>
        <h2>Need help with weak airflow in Splendora or nearby?</h2>
        <p>
          Explore <Link className="underline" href="/services/hvac-maintenance/">HVAC maintenance</Link> or{" "}
          <Link className="underline" href="/services/heating-repair/">heating repair</Link>.
        </p>
        <div className="hero-actions">
          <a className="home-button home-button-primary" href={PHONE_HREF}>Call Kingo</a>
          <a className="home-button home-button-secondary" href={BOOKING_URL}>Request service</a>
        </div>
      </section>
    </article>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { PinnacleGallery } from "@/components/PinnacleGallery";
import { ScrollRevealController } from "@/components/ScrollRevealController";
import { SiteFooter } from "@/components/SiteFooter";
import {
  SITE_URL,
  TRADER_DEVELOPMENT_INTAKE,
  TRADER_DEVELOPMENT_INTEREST_URL,
  TRADER_DEVELOPMENT_UPCOMING_INTAKE
} from "@/lib/site";

const WHY_US = [
  {
    slug: "pathways",
    title: "Professional Pathways",
    copy: "A considered introduction to the standards and routines behind serious market participation."
  },
  {
    slug: "structure",
    title: "Structured Practice",
    copy: "Develop a more deliberate process for preparation, execution and review."
  },
  {
    slug: "context",
    title: "Market Context",
    copy: "Connect macro conditions, market structure and liquidity to the decisions you make."
  },
  {
    slug: "risk",
    title: "Risk Discipline",
    copy: "Explore how consistency is supported by clear risk and decision frameworks."
  },
  {
    slug: "execution",
    title: "Execution Practice",
    copy: "Work through professional habits that help turn preparation into repeatable action."
  }
] as const;

const PINNACLE_REVEAL_SELECTORS = [".pinnacle-why__item"] as const;

export const metadata: Metadata = {
  title: "Aeora Trader Development | Professional Market Practice",
  description:
    "An in-person learning environment for market preparation, risk awareness, execution practice and more deliberate trading routines.",
  alternates: {
    canonical: "/pinnacle"
  },
  openGraph: {
    title: "Aeora Trader Development | Professional Market Practice",
    description:
      "An in-person learning environment for market preparation, risk awareness, execution practice and more deliberate trading routines.",
    url: `${SITE_URL}/pinnacle`
  }
};

export default function PinnaclePage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div
        id="top"
        className="site-shell site-shell--reading-progress pinnacle-page"
      >
        <Header />
        <ScrollRevealController
          rootSelector=".pinnacle-page"
          revealSelectors={PINNACLE_REVEAL_SELECTORS}
        />
        <main id="main">
          <section className="pinnacle-hero" aria-labelledby="pinnacle-title">
            <div className="section__inner pinnacle-hero__inner">
              <div className="pinnacle-hero__cover">
                <Image
                  src="/pinnacle/level-up-your-trading.png"
                  alt="Aeora Research Level-Up your trading environment programme visual"
                  fill
                  priority
                  sizes="(max-width: 800px) calc(100vw - 28px), 46vw"
                />
              </div>
              <div className="pinnacle-hero__content">
                <p className="section-kicker">Aeora Trader Development</p>
                <h1 id="pinnacle-title">Level up your trading environment.</h1>
                <p>
                  An in-person programme for traders developing a more
                  deliberate approach to market preparation, risk and
                  execution.
                </p>
                <div className="pinnacle-intakes" aria-label="Programme intake information">
                  <div className="pinnacle-intake pinnacle-intake--upcoming">
                    <div className="pinnacle-intake__status">
                      <p>Upcoming intake</p>
                      <strong
                        className={
                          TRADER_DEVELOPMENT_UPCOMING_INTAKE.status === "Open"
                            ? "pinnacle-intake__availability"
                            : undefined
                        }
                      >
                        {TRADER_DEVELOPMENT_UPCOMING_INTAKE.status}
                      </strong>
                      {TRADER_DEVELOPMENT_UPCOMING_INTAKE.availability ? (
                        <span className="pinnacle-intake__availability-note">
                          ({TRADER_DEVELOPMENT_UPCOMING_INTAKE.availability})
                        </span>
                      ) : null}
                    </div>
                    <dl>
                      <div>
                        <dt>Proposed dates</dt>
                        <dd>
                          {TRADER_DEVELOPMENT_UPCOMING_INTAKE.proposedDates}
                          {TRADER_DEVELOPMENT_UPCOMING_INTAKE.days ? (
                            <span>{TRADER_DEVELOPMENT_UPCOMING_INTAKE.days}</span>
                          ) : null}
                        </dd>
                      </div>
                      <div>
                        <dt>Location</dt>
                        <dd>{TRADER_DEVELOPMENT_UPCOMING_INTAKE.location}</dd>
                      </div>
                      <div>
                        <dt>Format</dt>
                        <dd>{TRADER_DEVELOPMENT_UPCOMING_INTAKE.format}</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="pinnacle-intake pinnacle-intake--history">
                    <div className="pinnacle-intake__status">
                      <p>Latest intake</p>
                      <strong>{TRADER_DEVELOPMENT_INTAKE.status}</strong>
                    </div>
                    <dl>
                      <div>
                        <dt>Previous dates</dt>
                        <dd>
                          {TRADER_DEVELOPMENT_INTAKE.dates}
                          <span>{TRADER_DEVELOPMENT_INTAKE.days}</span>
                        </dd>
                      </div>
                      <div>
                        <dt>Onboarding rate</dt>
                        <dd>100%<span>Latest class students who proceeded with onboarding</span></dd>
                      </div>
                    </dl>
                  </div>
                </div>
                <div className="pinnacle-hero__actions">
                  <a className="button button--primary" href="#programme">
                    More info
                  </a>
                  <Link className="button button--secondary" href="/trader-readiness">
                    Readiness Assessment
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section
            id="programme"
            className="pinnacle-programme section"
            aria-labelledby="programme-title"
          >
            <div className="section__inner pinnacle-programme__inner">
              <div className="pinnacle-programme__heading">
                <p className="section-kicker">The programme</p>
                <h2 id="programme-title">
                  <span>A practical introduction to</span>
                  <span>professional market practice.</span>
                </h2>
                <div className="pinnacle-programme__signal" aria-hidden="true">
                  <svg viewBox="0 0 620 132" preserveAspectRatio="none">
                    <path
                      className="pinnacle-programme__signal-rail"
                      d="M8 98 H152 V70 H306 V92 H458 V52 H612"
                    />
                    <path
                      className="pinnacle-programme__signal-route"
                      d="M8 98 H152 V70 H306 V92 H458 V52 H612"
                      pathLength="1"
                    />
                    <circle
                      className="pinnacle-programme__signal-node"
                      cx="152"
                      cy="70"
                      r="4"
                    />
                    <circle
                      className="pinnacle-programme__signal-node"
                      cx="306"
                      cy="92"
                      r="4"
                    />
                    <circle
                      className="pinnacle-programme__signal-node pinnacle-programme__signal-node--active"
                      cx="458"
                      cy="52"
                      r="5"
                    />
                    <path
                      className="pinnacle-programme__signal-arrow"
                      d="M602 44 L612 52 L602 60"
                    />
                  </svg>
                  <div className="pinnacle-programme__signal-labels">
                    <span>01 / Context</span>
                    <span>02 / Process</span>
                    <span>03 / Decision</span>
                  </div>
                </div>
              </div>
              <div className="pinnacle-programme__content">
                <p>
                  Aeora Trader Development brings together market intelligence,
                  trading process and risk awareness in a focused in-person
                  setting. It is designed for participants who want to build a
                  stronger foundation for disciplined market practice.
                </p>
                <ul>
                  <li>Market context and structured preparation</li>
                  <li>Risk, decision quality and review</li>
                  <li>Professional routines around execution</li>
                  <li>Full-Time Trader Career Pathway</li>
                </ul>
                <Link
                  className="pinnacle-programme__guide-link"
                  href="/professional-trader-career-malaysia"
                >
                  Explore the professional trader development guide
                </Link>
                <div className="pinnacle-programme__action">
                  <span className="pinnacle-programme__cta-signal" aria-hidden="true">
                    <span />
                  </span>
                  <a
                    className="button button--primary pinnacle-programme__interest-button"
                    href={TRADER_DEVELOPMENT_INTEREST_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Register interest via the Aeora Trader Development Google Form, opens in a new tab"
                  >
                    Register interest
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className="pinnacle-why section" aria-labelledby="why-title">
            <div className="section__inner pinnacle-why__inner">
              <div className="pinnacle-why__heading">
                <p className="section-kicker">Why Us?</p>
                <h2 id="why-title">Built around the work before a trade.</h2>
              </div>
              <div className="pinnacle-why__grid">
                {WHY_US.map((item, index) => (
                  <article
                    className={`pinnacle-why__item pinnacle-why__item--${item.slug}`}
                    data-index={String(index + 1).padStart(2, "0")}
                    key={item.slug}
                  >
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="pinnacle-gallery section" aria-labelledby="gallery-title">
            <div className="section__inner">
              <div className="pinnacle-gallery__heading">
                <p className="section-kicker">Gallery</p>
                <h2 id="gallery-title">Recent sessions and activities.</h2>
                <p>
                  A visual record of Aeora events, practical discussions and
                  market learning sessions.
                </p>
              </div>
              <PinnacleGallery />
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}

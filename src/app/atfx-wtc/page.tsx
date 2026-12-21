import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/Header";
import { PrizeCounter } from "@/components/PrizeCounter";
import { ScrollRevealController } from "@/components/ScrollRevealController";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_URL } from "@/lib/site";

const WHATSAPP_URL = "https://wa.me/60198899296";
const CAMPAIGN_ASSET_PATH = "/campaigns/atfx-world-trading-cup";
const ENGLISH_POSTER_SRC = `${CAMPAIGN_ASSET_PATH}/atfx-world-trading-cup-en-20260902.jpg`;
const CHINESE_POSTER_SRC = `${CAMPAIGN_ASSET_PATH}/atfx-world-trading-cup-zh-cn-20260904.jpg`;

const STAGES = [
  {
    number: "01",
    name: "Regional Qualifiers",
    dates: "17 Aug - 2 Oct 2026",
    detail:
      "The published rules stated that the top three traders by profit percentage return in each sub-region would advance to Stage 2."
  },
  {
    number: "02",
    name: "Regional Finals",
    dates: "14 Oct - 13 Nov 2026",
    detail:
      "The published campaign listed USD 10,000 and travel packages for the top three traders in each region."
  },
  {
    number: "03",
    name: "World Finals",
    dates: "December 2026",
    detail:
      "The published campaign listed five finalists competing for a combined USD 160,000."
  }
] as const;

const ENTRY_REQUIREMENTS = [
  "Use the dedicated eligible ATFX live trading account issued for the competition.",
  "Fund the competition account with a minimum deposit of USD 250.",
  "Trade on at least 10 different trading days during Stage 1.",
  "Hold every position for at least three minutes.",
  "Only positions opened and closed during the relevant competition period count.",
  "Use one eligible competition account; account transfers or withdrawals may result in disqualification."
] as const;

const POSTERS = [
  {
    language: "English",
    src: ENGLISH_POSTER_SRC,
    filename: "ATFX-World-Trading-Cup-2026-English.jpg",
    alt: "English ATFX World Trading Cup 2026 campaign poster"
  },
  {
    language: "Simplified Chinese",
    src: CHINESE_POSTER_SRC,
    filename: "ATFX-World-Trading-Cup-2026-Chinese.jpg",
    alt: "Simplified Chinese ATFX World Trading Cup 2026 campaign poster"
  }
] as const;

const WTC_REVEAL_SELECTORS = [
  ".wtc-region__heading",
  ".wtc-region__banner",
  ".wtc-heading",
  ".wtc-route__stage",
  ".wtc-prizes__summary > div"
] as const;

export const metadata: Metadata = {
  title: "ATFX World Trading Cup 2026 | Campaign Archive | Aeora Research",
  description:
    "Archive of the completed ATFX World Trading Cup 2026, including published campaign dates, entry requirements, posters and terms.",
  alternates: {
    canonical: "/atfx-wtc"
  },
  openGraph: {
    title: "ATFX World Trading Cup 2026 | Aeora Research",
    description:
      "Review archived campaign information for the ATFX World Trading Cup 2026, including dates, posters and terms.",
    url: `${SITE_URL}/atfx-wtc`,
    type: "website",
    images: [
      {
        url: `${CAMPAIGN_ASSET_PATH}/atfx-world-trading-cup-regions.png`,
        width: 1552,
        height: 488,
        alt: "ATFX World Trading Cup 2026 campaign archive"
      }
    ]
  }
};

export default function WorldTradingCupPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div
        id="top"
        className="site-shell site-shell--reading-progress wtc-page"
      >
        <Header />
        <ScrollRevealController
          rootSelector=".wtc-page"
          revealSelectors={WTC_REVEAL_SELECTORS}
        />
        <main id="main">
          <section className="wtc-hero" aria-labelledby="wtc-title">
            <Image
              className="wtc-hero__image"
              src={`${CAMPAIGN_ASSET_PATH}/atfx-world-trading-cup-regions.png`}
              alt=""
              fill
              priority
              loading="eager"
              sizes="100vw"
            />
            <div className="wtc-hero__veil" aria-hidden="true" />
            <div className="section__inner wtc-hero__inner">
              <p className="wtc-kicker">Campaign archive</p>
              <h1 id="wtc-title">
                <span className="wtc-hero__title-line wtc-hero__title-line--primary">
                  ATFX World Trading Cup
                </span>
                <span className="wtc-hero__title-line wtc-hero__title-line--accent">
                  2026 campaign archive.
                </span>
              </h1>
              <p className="wtc-hero__lead">
                The ATFX World Trading Cup 2026 has ended. This page preserves
                the published campaign information for reference.
              </p>
              <div className="wtc-hero__dates" aria-label="Important dates">
                <p>
                  <span>Stage 1 registration deadline</span>
                  <strong>14 September 2026</strong>
                  <span>Deadline passed</span>
                </p>
                <p>
                  <span>Stage 1 competition</span>
                  <strong>17 Aug - 2 Oct 2026</strong>
                </p>
              </div>
              <div className="wtc-actions">
                <a
                  className="button wtc-button wtc-button--gold"
                  href="#terms-title"
                >
                  View archived terms
                </a>
                <a
                  className="button wtc-button wtc-button--ghost"
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp assistance
                </a>
              </div>
              <p className="wtc-hero__note">
                This page does not describe a current event or registration.
              </p>
            </div>
          </section>

          <aside className="wtc-window" aria-label="Campaign status">
            <div className="section__inner wtc-window__inner">
              <p className="wtc-window__label">Campaign archive</p>
              <p className="wtc-window__date">This event has ended</p>
              <p className="wtc-window__guidance">
                The published registration deadline was 14 September 2026 and
                Stage 1 ended on 2 October 2026. This page is retained for
                reference, not as an invitation to register.
              </p>
            </div>
          </aside>

          <section className="wtc-region" aria-labelledby="region-title">
            <div className="section__inner wtc-region__inner">
              <div className="wtc-region__heading">
                <div>
                  <p className="wtc-kicker">Regional competition</p>
                  <h2 id="region-title">Southeast Asia region.</h2>
                </div>
                <p>
                  The published campaign included a Southeast Asia regional
                  competition. This summary is provided for historical reference.
                </p>
              </div>
              <figure className="wtc-region__banner">
                <Image
                  src={`${CAMPAIGN_ASSET_PATH}/atfx-world-trading-cup-regions.png`}
                  alt="ATFX World Trading Cup regions with Southeast Asia highlighted"
                  width={1552}
                  height={488}
                  sizes="(max-width: 720px) calc(100vw - 40px), 1120px"
                />
              </figure>
            </div>
          </section>

          <section className="wtc-section wtc-route" aria-labelledby="route-title">
            <div className="section__inner">
              <div className="wtc-heading">
                <p className="section-kicker">Competition route</p>
                <h2 id="route-title">From regional qualifier to world final.</h2>
                <p>
                  The published campaign described three stages, with account
                  and trading requirements for each stage.
                </p>
              </div>
              <div className="wtc-route__grid">
                {STAGES.map((stage) => (
                  <article className="wtc-route__stage" key={stage.number}>
                    <p className="wtc-route__number">Stage {stage.number}</p>
                    <h3>{stage.name}</h3>
                    <p className="wtc-route__dates">{stage.dates}</p>
                    <p>{stage.detail}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section
            className="wtc-section wtc-entry"
            aria-labelledby="entry-title"
          >
            <div className="section__inner wtc-entry__inner">
              <div className="wtc-entry__heading">
                <p className="section-kicker section-kicker--dark">
                  Stage 1 essentials
                </p>
                <h2 id="entry-title">The published entry requirements.</h2>
                <p>
                  All times follow GMT+8 / MT5 server time. The English version
                  of the official terms prevails if there is any discrepancy.
                </p>
              </div>
              <ol className="wtc-entry__list">
                {ENTRY_REQUIREMENTS.map((requirement, index) => (
                  <li key={requirement}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{requirement}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section
            id="prizes"
            className="wtc-section wtc-prizes"
            aria-labelledby="prizes-title"
          >
            <div className="section__inner wtc-prizes__inner">
              <div className="wtc-prizes__heading">
                <p className="section-kicker">Prizes</p>
                <h2 id="prizes-title">Performance carries forward.</h2>
              </div>
              <div className="wtc-prizes__detail">
                <div className="wtc-prizes__summary">
                  <div>
                    <p>Stage 1 / per sub-region</p>
                    <PrizeCounter amount={1000} duration={950} />
                    <span>USD 500 / USD 250</span>
                  </div>
                  <div>
                    <p>Stage 2 / per region</p>
                    <PrizeCounter amount={5000} delay={140} duration={1150} />
                    <span>USD 3,000 / USD 2,000 + travel package</span>
                  </div>
                  <div className="wtc-prizes__final">
                    <p>Stage 3 / combined final</p>
                    <PrizeCounter
                      amount={160000}
                      className="wtc-prizes__grand-total"
                      delay={280}
                      duration={1800}
                      grand
                    />
                    <span>Shared across the top five finalists</span>
                  </div>
                </div>
                <p className="wtc-prizes__note">
                  Prize eligibility, ranking methodology and payment conditions
                  are governed by ATFX&apos;s official promotion terms.
                </p>
              </div>
            </div>
          </section>

          <section
            className="wtc-section wtc-posters"
            aria-labelledby="posters-title"
          >
            <div className="section__inner">
              <div className="wtc-heading wtc-heading--split">
                <div>
                  <p className="section-kicker">Campaign materials</p>
                  <h2 id="posters-title">View or download the official posters.</h2>
                </div>
                <p>
                  Full campaign information is available in English and
                  Simplified Chinese. Select a poster to inspect the full-size
                  artwork.
                </p>
              </div>
              <div className="wtc-posters__grid">
                {POSTERS.map((poster) => (
                  <figure className="wtc-poster" key={poster.language}>
                    <a
                      className="wtc-poster__image"
                      href={poster.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View the full ${poster.language} ATFX World Trading Cup poster`}
                    >
                      <Image
                        src={poster.src}
                        alt={poster.alt}
                        width={2160}
                        height={5400}
                        sizes="(max-width: 720px) calc(100vw - 40px), 48vw"
                      />
                    </a>
                    <figcaption>
                      <div>
                        <span>Official poster</span>
                        <strong>{poster.language}</strong>
                      </div>
                      <div className="wtc-poster__links">
                        <a
                          href={poster.src}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View full size
                        </a>
                        <a href={poster.src} download={poster.filename}>
                          Download JPG
                        </a>
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          <section className="wtc-section wtc-terms" aria-labelledby="terms-title">
            <div className="section__inner wtc-terms__inner">
              <div className="wtc-terms__heading">
                <p className="section-kicker">Official terms</p>
                <h2 id="terms-title">Read the complete promotion terms.</h2>
                <p>
                  This archived page is a practical summary only. Review the
                  published ATFX terms and conditions for the original campaign.
                </p>
                <div className="wtc-actions">
                  <a
                    className="button button--primary"
                    href={`${CAMPAIGN_ASSET_PATH}/atfx-world-trading-cup-terms.pdf`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View full terms
                  </a>
                  <a
                    className="button button--secondary"
                    href={`${CAMPAIGN_ASSET_PATH}/atfx-world-trading-cup-terms.pdf`}
                    download="ATFX-World-Trading-Cup-2026-Terms.pdf"
                  >
                    Download PDF
                  </a>
                </div>
              </div>
              <div className="wtc-terms__viewer">
                <iframe
                  title="ATFX World Trading Cup 2026 official terms and conditions"
                  src={`${CAMPAIGN_ASSET_PATH}/atfx-world-trading-cup-terms.pdf#view=FitH`}
                />
              </div>
            </div>
          </section>

          <section className="wtc-support" aria-labelledby="support-title">
            <div className="section__inner wtc-support__inner">
              <div>
                <p className="wtc-kicker">Campaign enquiries</p>
                <h2 id="support-title">Questions about this archive?</h2>
                <p>
                  Contact Douglas on WhatsApp for questions about the archived
                  campaign.
                </p>
              </div>
              <div className="wtc-actions">
                <a
                  className="button wtc-button wtc-button--ghost"
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Douglas
                </a>
              </div>
            </div>
          </section>

          <section className="wtc-risk" aria-label="Risk disclosure">
            <div className="section__inner">
              <p>
                <strong>Risk disclosure:</strong> Trading forex and contracts
                for difference is speculative and carries a high level of risk.
                You may lose some or all of your invested capital. Consider
                whether you understand how CFDs work and whether you can afford
                to take the risk. Seek independent professional advice where
                appropriate.
              </p>
              <p>
                The ATFX World Trading Cup was organised and administered by AT
                Global Markets LLC / ATFX. Aeora Research provided a dedicated
                registration pathway and participant support; it does not
                administer the competition, determine eligibility or award
                prizes.
              </p>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}

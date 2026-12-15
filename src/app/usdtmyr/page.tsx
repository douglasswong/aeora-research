import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { SiteFooter } from "@/components/SiteFooter";
import { ScrollRevealController } from "@/components/ScrollRevealController";
import { CONTACT_EMAIL, HOTLINE_PHONE, SITE_URL } from "@/lib/site";
import "./usdtmyr.css";

export const metadata: Metadata = {
  title: "USDT / MYR Exchange Enquiries | Aeora Research",
  description: "Enquire about USDT and MYR exchange rates, dealing hours, payment methods and verification requirements.",
  alternates: { canonical: "/usdtmyr" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "USDT / MYR Exchange Enquiries | Aeora Research",
    description: "Enquire about USDT and MYR exchange rates, dealing hours, payment methods and verification requirements.",
    url: `${SITE_URL}/usdtmyr`,
    siteName: "Aeora Research",
    type: "website"
  }
};

const steps = [
  { number: "01", title: "Ask for a rate", text: "Contact our team with the amount and whether you wish to buy or sell USDT." },
  { number: "02", title: "Confirm the deal", text: "Review the quoted rate and agree on the payment method and settlement details." },
  { number: "03", title: "Pay or send USDT", text: "Complete the agreed payment or coin transfer within the 15-minute window." },
  { number: "04", title: "Complete settlement", text: "Funds are released after we receive the agreed payment or USDT." }
] as const;

const motionTargets = [
  ".usdt-exchange-visual",
  ".usdt-section__header",
  ".usdt-steps li",
  ".usdt-notice",
  ".usdt-details > div",
  ".usdt-kyc__body",
  ".usdt-contact__inner"
] as const;

export default function UsdtMyrPage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div id="top" className="site-shell site-shell--reading-progress usdt-page">
        <Header />
        <ScrollRevealController rootSelector=".usdt-page" revealSelectors={motionTargets} rootDataKey="usdtMotion" revealDataKey="usdtReveal" delayVariable="--usdt-reveal-delay" />
        <main id="main">
          <section className="usdt-intro" aria-labelledby="usdt-title">
            <div className="section__inner">
              <p className="section-kicker">Aeora Research / Exchange Enquiries</p>
              <div className="usdt-intro__grid">
                <div className="usdt-intro__content">
                  <span className="usdt-intro__watermark" aria-hidden="true">&#x20AE;</span>
                  <h1 id="usdt-title">USDT / MYR</h1>
                  <p className="usdt-intro__lead">Local trusted exchange service.</p>
                  <p className="usdt-intro__copy">Request a rate and discuss bank transfer or cash arrangements with our team.</p>
                  <div className="usdt-intro__actions">
                    <a className="button button--primary usdt-intro__rate" href={`mailto:${CONTACT_EMAIL}?subject=USDT%20%2F%20MYR%20rate%20enquiry`}>Ask for a rate</a>
                    <a className="usdt-intro__phone" href={HOTLINE_PHONE.href} aria-label={`Call the official Aeora hotline, ${HOTLINE_PHONE.label}`} title="Official Aeora hotline"><span className="usdt-intro__phone-number">{HOTLINE_PHONE.label}</span><span className="usdt-intro__phone-mark" aria-hidden="true">&#10003;</span></a>
                  </div>
                </div>
                <div className="usdt-intro__facts">
                  <p className="usdt-intro__facts-heading">Volume Requirement</p>
                  <dl className="usdt-quick-facts">
                    <div><dt>Bank transfer minimum</dt><dd>100 USDT</dd></div>
                    <div><dt>Cash deal minimum</dt><dd>10,000 USDT</dd></div>
                    <div><dt>Dealing hours</dt><dd>Mon - Fri<br /><span>11:00 am - 6:00 pm</span><br /><span>Malaysia Time (GMT+8)</span></dd></div>
                  </dl>
                </div>
              </div>
            </div>
          </section>

          <section className="usdt-section usdt-process" aria-labelledby="usdt-process-title">
            <div className="section__inner">
              <div className="usdt-exchange-visual" aria-hidden="true">
                <div className="usdt-exchange-visual__currency"><div className="usdt-exchange-visual__label"><Image src="/usdtmyr/malaysia-flag.png" width={30} height={15} alt="" /><span>MYR</span></div><small>Malaysian Ringgit<br />(Fiat Currency)</small></div>
                <div className="usdt-exchange-visual__routes">
                  <div className="usdt-exchange-visual__route usdt-exchange-visual__route--out"><span>&rarr;</span></div>
                  <div className="usdt-exchange-visual__route usdt-exchange-visual__route--back"><span>&larr;</span></div>
                </div>
                <div className="usdt-exchange-visual__currency usdt-exchange-visual__currency--right"><div className="usdt-exchange-visual__label"><span>USDT</span><Image src="/usdtmyr/tether-logo.png" width={30} height={30} alt="" /></div><small>Tether<br />(Cryptocurrency)</small></div>
              </div>
              <div className="usdt-section__header"><p className="section-kicker">The process</p><h2 id="usdt-process-title">How a deal works</h2></div>
              <ol className="usdt-steps">
                {steps.map((step) => <li key={step.number}><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}
              </ol>
              <p className="usdt-notice"><strong>15-minute rate window.</strong> Rates vary with market conditions. Payment or coin transfer must be completed within 15 minutes after the deal is confirmed.</p>
            </div>
          </section>

          <section className="usdt-section usdt-arrangements" aria-labelledby="usdt-arrangements-title">
            <div className="section__inner usdt-split">
              <div className="usdt-section__header"><p className="section-kicker">Before you deal</p><h2 id="usdt-arrangements-title">Dealing arrangements</h2></div>
              <div className="usdt-details">
                <div><h3>Hours and booking</h3><p>Standard dealing hours are Monday to Friday, 11:00 am to 6:00 pm. Outside these hours, including weekends, special arrangements are needed. For orders of RM450,000 or more, booking one day ahead is recommended to prepare the entire deal.</p></div>
                <div><h3>Bank transfers</h3><p>Instant transfer, DuitNow, RENTAS and TNGO are accepted. IBG and cheques are not accepted. Use an accurate payment reference and follow your bank&apos;s instructions.</p></div>
                <div><h3>Cash delivery</h3><ul><li>Available in Kuala Lumpur and Selangor; other states require special arrangements.</li><li>Same-day delivery, typically within 45 minutes to several hours.</li><li>Doorstep delivery: RM50 plus runner fees.</li><li>Confirm arrangements with our team in advance.</li></ul></div>
                <div><h3>Payment and payout</h3><ul><li>Buyers normally pay by bank transfer first.</li><li>Sellers normally send USDT first.</li><li>Bank transfer or cash payout is available on request and subject to arrangement.</li><li>Verify payment and wallet details through an official Aeora channel before sending funds.</li></ul></div>
                <div><h3>Other currencies</h3><p>EUR, USD, CHF and SGD, as well as offshore bank transfers, may be arranged on request. Availability and terms must be confirmed for each deal.</p></div>
              </div>
            </div>
          </section>

          <section className="usdt-section usdt-kyc" aria-labelledby="usdt-kyc-title">
            <div className="section__inner usdt-split">
              <div className="usdt-section__header"><p className="section-kicker">Verification</p><h2 id="usdt-kyc-title">KYC requirements</h2><p>One-time verification applies to all clients for anti-money-laundering checks and our ongoing dealing relationship.</p></div>
              <div className="usdt-kyc__body">
                <p>We accept a personal identification card (IC) or company registration documents (SSM). For personal identification, the front of the IC is required for now.</p>
                <ul><li>Use a valid, current document.</li><li>Show all four edges and keep all wording clear.</li><li>Avoid reflections, blur, cropping, watermarks or other edits.</li></ul>
                <p>Before sharing identification, verify the recipient through an official Aeora contact and ask for the approved secure submission method. Do not send identification through an unverified link or account.</p>
                <Link className="usdt-link" href="/security">Verify official Aeora channels <span aria-hidden="true">&rarr;</span></Link>
              </div>
            </div>
          </section>

          <section className="usdt-contact" aria-labelledby="usdt-contact-title">
            <div className="section__inner usdt-contact__inner"><div><p className="section-kicker">Enquiries</p><h2 id="usdt-contact-title">Discuss your deal.</h2><p>Confirm the rate, settlement method and arrangements with our team before sending funds.</p></div><a className="button button--primary" href={`mailto:${CONTACT_EMAIL}?subject=USDT%20%2F%20MYR%20rate%20enquiry`}>Contact Aeora</a></div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}

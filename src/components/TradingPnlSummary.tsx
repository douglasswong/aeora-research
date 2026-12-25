"use client";

import { useEffect, useRef, useState } from "react";

const DURATION_MS = 1400;
const USD_FORMAT = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const THOUSANDS_FORMAT = new Intl.NumberFormat("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const MYR_FORMAT = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

function Amount({ value, prefix, decimals, progress, suffix = "" }: { value: number; prefix: string; decimals: number; progress: number; suffix?: string }) {
  const format = (amount: number) => prefix + (decimals === 2 ? USD_FORMAT : decimals === 1 ? THOUSANDS_FORMAT : MYR_FORMAT).format(amount) + suffix;
  const final = format(value);
  return <span className="recap-count"><span className="sr-only">{final}</span><span className="recap-count__visual" aria-hidden="true"><span className="recap-count__sizer">{final}</span><span className="recap-count__value" data-animated-current>{format(value * progress)}</span></span></span>;
}

export function TradingPnlSummary() {
  const container = useRef<HTMLElement>(null);
  const played = useRef(false);
  const [progress, setProgress] = useState(1);
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");

  useEffect(() => {
    const node = container.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let start: number | undefined;
    const finish = () => { cancelAnimationFrame(frame); setProgress(1); setPhase("done"); };
    const onMotionChange = () => { if (motion.matches) finish(); };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || played.current) return;
      played.current = true;
      observer.disconnect();
      if (motion.matches) { setPhase("done"); return; }
      setProgress(0);
      setPhase("running");
      const tick = (now: number) => {
        start ??= now;
        const elapsed = Math.min((now - start) / DURATION_MS, 1);
        setProgress(1 - (1 - elapsed) ** 3);
        if (elapsed < 1) frame = requestAnimationFrame(tick);
        else setPhase("done");
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.15 });
    motion.addEventListener("change", onMotionChange);
    observer.observe(node);
    return () => { observer.disconnect(); motion.removeEventListener("change", onMotionChange); cancelAnimationFrame(frame); };
  }, []);

  return <figure ref={container} className="recap-summary" data-count-phase={phase} aria-label="Reported trading profit and loss at 25 December 2026 close">
    <header className="recap-summary__header"><span>ONE ACCOUNT / 25 DECEMBER 2026 CLOSE</span><strong>Trading P&amp;L</strong><small>USD, with illustrative MYR equivalents</small></header>
    <dl className="recap-summary__gross">
      <div><dt>Gross profits</dt><dd className="recap-summary__positive"><strong className="recap-summary__number"><Amount value={134.04} prefix="+$" suffix="k" decimals={2} progress={progress} /></strong><span><Amount value={556467} prefix="Approx. RM" decimals={0} progress={progress} /></span></dd></div>
      <div><dt>Gross losses</dt><dd className="recap-summary__negative"><strong className="recap-summary__number"><Amount value={70.97} prefix="−$" suffix="k" decimals={2} progress={progress} /></strong><span><Amount value={294632} prefix="Approx. −RM" decimals={0} progress={progress} /></span></dd></div>
    </dl>
    <dl className="recap-summary__adjustments">
      <div><dt>Trading P&amp;L before swap, approximate</dt><dd><strong className="recap-summary__number"><Amount value={63.07} prefix="+$" suffix="k" decimals={2} progress={progress} /></strong><span><Amount value={261835} prefix="Approx. RM" decimals={0} progress={progress} /></span></dd></div>
      <div><dt>Swap charges</dt><dd><strong className="recap-summary__number"><Amount value={2666.71} prefix="−$" decimals={2} progress={progress} /></strong><span><Amount value={11071} prefix="Approx. −RM" decimals={0} progress={progress} /></span></dd></div>
    </dl>
    <div className="recap-summary__total"><div><span>Trading P&amp;L after swap, approximate</span><strong className="recap-summary__number"><Amount value={60.4} prefix="$" suffix="k" decimals={1} progress={progress} /></strong><small><Amount value={250751} prefix="Approx. RM" decimals={0} progress={progress} /></small></div><p>Displayed commission: $0.00<br />Before any other applicable costs</p></div>
    <figcaption><span className="recap-summary__source">Source: <a href="/research/trading-recap-profit-summary-snapshot.png" target="_blank" rel="noopener noreferrer">MT5 profit snapshot at 25 December 2026 close</a>. Gross profits, losses and total are rounded as displayed; pre-swap P&amp;L is calculated from those rounded amounts.</span>MYR amounts are illustrative, using <a href="https://data.bnm.gov.my/dashboards/exchange-rates" target="_blank" rel="noreferrer">Bank Negara Malaysia&apos;s 24 December 2026, 12:00 middle rate</a> of USD1 = RM4.1515. They are not actual conversions or the sum of individual trade-date MYR values.</figcaption>
  </figure>;
}

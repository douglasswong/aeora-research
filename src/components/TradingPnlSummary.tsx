"use client";

import { useEffect, useRef, useState } from "react";

const DURATION_MS = 1400;
const USD_FORMAT = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const MYR_FORMAT = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

function Amount({ value, prefix, decimals, progress }: { value: number; prefix: string; decimals: number; progress: number }) {
  const format = (amount: number) => prefix + (decimals === 2 ? USD_FORMAT : MYR_FORMAT).format(amount);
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

  return <figure ref={container} className="recap-summary" data-count-phase={phase} aria-label="Reported trading profit and loss through 24 December 2026">
    <header className="recap-summary__header"><span>ONE ACCOUNT / 24 DECEMBER 2026</span><strong>Trading P&amp;L</strong><small>USD, with illustrative MYR equivalents</small></header>
    <dl className="recap-summary__gross">
      <div><dt>Gross profits</dt><dd className="recap-summary__positive"><strong className="recap-summary__number"><Amount value={133656.14} prefix="+$" decimals={2} progress={progress} /></strong><span><Amount value={554873} prefix="Approx. RM" decimals={0} progress={progress} /></span></dd></div>
      <div><dt>Gross losses</dt><dd className="recap-summary__negative"><strong className="recap-summary__number"><Amount value={70968.87} prefix="−$" decimals={2} progress={progress} /></strong><span><Amount value={294627} prefix="Approx. −RM" decimals={0} progress={progress} /></span></dd></div>
    </dl>
    <dl className="recap-summary__adjustments">
      <div><dt>Trading P&amp;L before swap</dt><dd><strong className="recap-summary__number"><Amount value={62687.27} prefix="+$" decimals={2} progress={progress} /></strong><span><Amount value={260246} prefix="Approx. RM" decimals={0} progress={progress} /></span></dd></div>
      <div><dt>Swap charges</dt><dd><strong className="recap-summary__number"><Amount value={2651.49} prefix="−$" decimals={2} progress={progress} /></strong><span><Amount value={11008} prefix="Approx. −RM" decimals={0} progress={progress} /></span></dd></div>
    </dl>
    <div className="recap-summary__total"><div><span>Trading P&amp;L after swap</span><strong className="recap-summary__number"><Amount value={60035.78} prefix="$" decimals={2} progress={progress} /></strong><small><Amount value={249239} prefix="Approx. RM" decimals={0} progress={progress} /></small></div><p>Displayed commission: $0.00<br />Before any other applicable costs</p></div>
    <figcaption>MYR amounts are illustrative, using <a href="https://data.bnm.gov.my/dashboards/exchange-rates" target="_blank" rel="noreferrer">Bank Negara Malaysia&apos;s 24 December 2026, 12:00 middle rate</a> of USD1 = RM4.1515. They are not actual conversions or the sum of individual trade-date MYR values.</figcaption>
  </figure>;
}

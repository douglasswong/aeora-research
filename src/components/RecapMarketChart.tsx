"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export function RecapMarketChart({ market, file, feed, height = 941 }: { market: string; file: string; feed: string; height?: number }) {
  const src = `/research/trading-recap-2026-${file}-chart.png`;
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const alt = `${market} daily chart with red short-exposure areas and green take-profit or potential long-exposure areas marked by Aeora`;
  const open = () => { setZoomed(false); dialog.current?.showModal(); };
  const preventMenu = (event: React.MouseEvent) => event.preventDefault();

  return <figure className="recap-market-chart" onContextMenu={preventMenu}>
    <div className="recap-market-chart__header"><div><span>2026 / TRADE ZONES</span><h3>{market}</h3></div><button type="button" onClick={open}><span aria-hidden="true">⛶</span> View chart</button></div>
    <button className="recap-market-chart__image" type="button" onClick={open} aria-label={`View ${market} chart in detail`}><Image src={src} alt={alt} width={1672} height={height} sizes="(max-width: 800px) 100vw, 720px" draggable={false} /></button>
    <figcaption><div className="recap-market-chart__legend"><span><i className="recap-market-chart__swatch recap-market-chart__swatch--short" aria-hidden="true" />Red: short exposure building zone</span><span><i className="recap-market-chart__swatch recap-market-chart__swatch--green" aria-hidden="true" />Aeora green: take profit and/or switch to long exposure</span></div><p>Zones are approximate and illustrate areas of interest, not exact entries or exits. Chart feed: {feed}; markings: Aeora.</p></figcaption>
    <dialog ref={dialog} className="recap-chart-dialog" aria-label={`${market} chart viewer`} onContextMenu={preventMenu} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="recap-chart-dialog__bar"><strong>{market} / 2026</strong><div><button type="button" onClick={() => setZoomed(!zoomed)} aria-label={zoomed ? "Fit chart to screen" : "Zoom in on chart"} title={zoomed ? "Fit to screen" : "Zoom in"}><span aria-hidden="true">{zoomed ? "−" : "+"}</span></button><button type="button" onClick={() => dialog.current?.close()} aria-label="Close chart" title="Close chart" autoFocus><span aria-hidden="true">×</span></button></div></div>
      <div className="recap-chart-dialog__body"><Image className={zoomed ? "recap-chart-dialog__image is-zoomed" : "recap-chart-dialog__image"} src={src} alt={alt} width={1672} height={height} unoptimized draggable={false} /></div>
    </dialog>
  </figure>;
}

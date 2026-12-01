import Link from "next/link";
import Image from "next/image";
import "./multi-asset-outlook.css";

export const multiAssetPoints = [
  "Gold: neutral to slightly bullish, with $3,400 an early warning and $3,800 the recovery test.",
  "Silver: consolidation first; below $40 invites valuation research, not an assumption that a bottom is in.",
  "Brent: the proposed $87-$95 range faces a still-backwardated forward curve and persistent supply risk.",
  "FCPO: elevated inventories and weaker import demand weigh near term; a sustained drawdown could change the medium-term case."
] as const;

export const multiAssetSources = [
  { label: "Malaysian Palm Oil Board: October 2026 industry summary, preliminary", href: "https://bepi.mpob.gov.my/stat/web_report1.php?val=202684" },
  { label: "Bernama: FCPO contract closing prices, 30 November 2026", href: "https://www.bernama.com/en/market/news.php?id=2641781" },
  { label: "Bloomberg via The Edge: China palm olein cargo cancellations, 20 November 2026", href: "https://theedgemalaysia.com/node/826655" },
  { label: "ICE: Brent crude futures, delayed contract quotations", href: "https://www.ice.com/products/219/brent-crude-futures/data?marketid=5280993" },
  { label: "EIA: weekly US oil inventories, week ended 20 November 2026", href: "https://www.eia.gov/dnav/pet/pet_stoc_wstk_dcu_NUS_W.htm" },
  { label: "World Gold Council: Q3 2026 central-bank and ETF demand", href: "https://www.gold.org/news-and-events/press-releases/central-bank-buying-and-etf-inflows-support-gold-demand-q3" },
  { label: "Bullion Exchanges: 30 November 2026, 9:30 AM ET metals market snapshot", href: "https://bullionexchanges.com/blog/market-report-by-bullion-exchanges-nov-30-2026" },
  { label: "Silver Institute: 2026 interim supply and demand forecast, 12 November", href: "https://silverinstitute.org/silver-market-set-for-sixth-consecutive-annual-deficit-in-2026/" },
  { label: "CFTC: COMEX futures-only commitments, 24 November 2026", href: "https://www.cftc.gov/dea/futures/deacmxsf.htm" },
  { label: "Heraeus Precious Metals: 2027 precious-metals outlook", href: "https://www.heraeus-precious-metals.com/en/precious-metal-trading/trading-overview/" },
  { label: "OPEC: official news releases and production decisions", href: "https://www.opec.org/opec_web/en/press_room/28.htm" }
] as const;

const markets = [
  { name: "Gold", symbol: "XAU", bias: "Neutral / slightly bullish", zone: "$3,300-3,700", trigger: "Above $3,800", risk: "Below $3,400" },
  { name: "Silver", symbol: "XAG", bias: "Neutral / constructive later", zone: "$40-50", trigger: "Above $50", risk: "Below $40" },
  { name: "Brent", symbol: "UKOIL", bias: "Neutral / slightly bearish", zone: "$87-95", trigger: "Above $100", risk: "Below $83" },
  { name: "FCPO", symbol: "Palm Oil", bias: "Bearish near term", zone: "RM4,200 support", trigger: "Drawdown + price recovery", risk: "Sustained break below RM4,200" }
] as const;

export function MultiAssetCover({ articleCover = true }: { articleCover?: boolean }) {
  return <figure className="multi-cover" aria-label="Gold, silver, oil and palm oil outlook cover">
    <div className="multi-cover__media"><Image src="/research/four-commodity-outlook-december-2026.png" alt="Illustrative gold and silver bars with oil samples and a palm frond" fill priority={articleCover} sizes="(max-width: 720px) 100vw, 1200px" /><div className="multi-cover__heading"><span>AEORA RESEARCH / 01 DEC 2026</span><strong>FOUR MARKETS.<br />FOUR SETUPS.</strong><p>Gold / Silver / Brent / FCPO</p></div></div>
    <figcaption>Original illustrative image for this research note. Not a depiction of a specific commodity holding or market event.</figcaption>
  </figure>;
}

function Dashboard() {
  return <figure className="multi-figure"><div className="multi-figure__head"><span>01 / AEORA SCENARIOS</span><h2>Four markets at a glance</h2><p>Proposed zones, not observed prices or guaranteed outcomes.</p></div><div className="multi-dashboard">{markets.map(m => <div key={m.name}><strong>{m.name} <small>({m.symbol})</small></strong><span>{m.bias}</span><dl><div><dt>Primary zone</dt><dd>{m.zone}</dd></div><div><dt>Bullish trigger</dt><dd>{m.trigger}</dd></div><div><dt>Risk threshold</dt><dd>{m.risk}</dd></div></dl></div>)}</div><figcaption>USD per troy ounce for metals; USD per barrel for Brent; MYR per metric tonne for FCPO. UKOIL is a common platform label for Brent; contracts and quotes vary. Breakouts require sustained acceptance.</figcaption></figure>;
}

function SignalStrip({ label, items, source }: { label: string; items: readonly { value: string; text: string }[]; source: string }) {
  return <aside className="multi-signal" aria-label={label}><div className="multi-signal__title">{label}</div><div className="multi-signal__items">{items.map(item => <div key={item.value}><strong>{item.value}</strong><span>{item.text}</span></div>)}</div><p>{source}</p></aside>;
}

function MetalsMap() {
  return <figure className="multi-figure"><div className="multi-figure__head"><span>02 / AEORA PRICE MAP</span><h2>Consolidation first</h2><p>Levels are proposed scenarios, not independently established support or forecasts of timing.</p></div><div className="multi-maps"><div><strong>GOLD / USD per oz</strong><div className="multi-map"><span>$3,000-3,100<br /><small>Deeper correction</small></span><span>$3,300-3,700<br /><small>Proposed range</small></span><span>&gt;$3,800<br /><small>Recovery test</small></span><span>$4,000<br /><small>Psychological level</small></span></div><p>Below $3,400 is an early warning within the proposed range, not automatic confirmation of $3,000.</p></div><div><strong>SILVER / USD per oz</strong><div className="multi-map"><span>$35-37<br /><small>Deeper interest</small></span><span>$40-50<br /><small>Proposed range</small></span><span>&gt;$50<br /><small>Recovery test</small></span><span>$57-60<br /><small>Potential resistance</small></span></div><p>Valuation interest is not proof of support; the thesis must be reassessed as conditions change.</p></div></div></figure>;
}

function StockChart() {
  const rows = [{ month: "Jul", value: 2.628 }, { month: "Aug", value: 2.819 }, { month: "Sep", value: 3.511 }, { month: "Oct", value: 3.621 }];
  return <figure className="multi-figure"><div className="multi-figure__head"><span>03 / MPOB DATA</span><h2>Malaysia&apos;s palm oil stocks rose</h2><p>Month-end total palm oil stocks, million tonnes, 2026</p></div><div className="multi-bars">{rows.map(r => <div className="multi-bar" key={r.month}><span>{r.month}</span><div><i style={{ width: `${r.value / 4 * 100}%` }} /></div><strong>{r.value.toFixed(3)}</strong></div>)}</div><figcaption>Source: Malaysian Palm Oil Board. September revised; October preliminary. Scale starts at zero and ends at 4 million tonnes. Rounded to three decimals.</figcaption></figure>;
}

export function MultiAssetOutlook() {
  return <>
    <p className="research-article__lead">A supportive long-term story does not guarantee a smooth near-term market. Gold and silver face restrictive monetary conditions; Brent balances supply recovery against delivery risk; and Malaysian palm oil starts with substantial inventory. Our job is to identify what would change those setups.</p>
    <Dashboard />
    <section><p className="section-kicker">01 / GOLD</p><h2>Consolidation before the next move</h2>
      <p>Aeora&apos;s base case is a broad $3,300-$3,700 range over the next three to four months, with a slightly bullish inclination rather than an uninterrupted rally. The 30 November Phillip Capital report cites COMEX gold at $3,668.50 and discusses spot near $3,690 in early Asian trading. Those are different instruments and observation times, not interchangeable spot closes. The upper end of the proposed range was already being tested; a sustained move beyond it would make the range assumption less useful.</p>
      <p>The World Gold Council estimates central banks bought a net 321 tonnes in Q3 and gold ETFs added 211 tonnes. Those are historical flows, not a guarantee of current buying. Real yields and the dollar can still dominate in the short run. Phillip describes buying on weakness but warns that $3,750-$3,800 may attract sellers; Heraeus expects initial monetary pressure before a possible later recovery. Its $3,250-$5,000 range is its own 2027 forecast, not Aeora&apos;s.</p>
      <SignalStrip label="Gold demand / Q3 2026" items={[{ value: "321t", text: "Central-bank net purchases" }, { value: "211t", text: "Gold ETF inflows" }]} source="Source: World Gold Council. Historical quarterly estimates, not current flows." />
      <p>Aeora has observed reports of Malaysian dealer pre-orders and delayed delivery around $3,500. These are preliminary local observations, not a verified nationwide shortage or proof of global wholesale scarcity. Product mix, inventory policy, import timing, currency and distribution can all affect availability. Confirming broader tightness requires comparable dealer premiums, delivery times and wholesale evidence.</p>
      <p><strong>Scenarios:</strong> The base case holds while the range remains accepted and neither real yields nor demand delivers a decisive shock. Sustained acceptance above $3,800, supported by improving flows and softer real yields, opens a test of $4,000; a failure back below the breakout weakens that case. A break below $3,400 is an early warning within the range; persistent selling and deteriorating demand could expose $3,100-$3,000, but a quick reclaim would challenge that bearish reading.</p>
    </section>
    <MetalsMap />
    <section><p className="section-kicker">02 / SILVER</p><h2>Relative value, but patience first</h2>
      <p>Aeora favours $40-$50 consolidation before a more constructive medium-term opportunity. Sustained acceptance above $50 would improve the recovery case, with $57-$60 potential resistance. Below $40 raises valuation interest, while $35-$37 is a deeper research zone, not a low-risk entry. Our emphasis is unleveraged physical or spot exposure, not an instruction to buy or to take leveraged CFD risk.</p>
      <p>The Silver Institute&apos;s November forecast puts the 2026 supply deficit at 35 million ounces, but also expects demand to fall 5% and recycling to rise 6%. A deficit can coexist with falling prices when above-ground stocks or investor selling fill the gap. Non-solar industrial demand is forecast to grow, while photovoltaic manufacturers use less silver per cell and substitute other materials. Heraeus expects further solar-demand pressure in 2027, even if installations recover, and estimates its own $35-$75 range for the year.</p>
      <SignalStrip label="Silver balance / 2026 forecast" items={[{ value: "35m oz", text: "Forecast market deficit" }, { value: "-5%", text: "Forecast total demand" }, { value: "+6%", text: "Forecast recycling" }]} source="Source: Silver Institute / Metals Focus, 12 November 2026. Forecasts, not final results." />
      <p>A 30 November 9:30 AM ET Bullion Exchanges market snapshot lists gold at $3,628.90 and silver at $43.27 per ounce, implying a ratio near 83.9. The publisher does not specify the exact quote methodology, so this is an indicative same-time reference, not an official close. Our earlier <Link href="/research/silver-below-50-gold-silver-ratio-outlook">silver study</Link> used a separate 13 November Reuters spot snapshot at 78.1; different feeds limit direct comparison. A high ratio is not a timing signal: silver can remain relatively cheap for extended periods, particularly if industrial demand or investment flows weaken.</p>
      <p><strong>Scenarios:</strong> The base case needs range acceptance and no decisive deterioration in investment demand. A sustained move above $50, improving ETF demand and a less restrictive rates backdrop would favour the upside; a failed reclaim undermines it. A sustained break below $40 alongside weaker fabrication or investor outflows favours the bearish alternative; $35-$37 requires renewed assessment, and a reversal back above $40 would weaken the breakdown case.</p>
    </section>
    <section><p className="section-kicker">03 / BRENT</p><h2>Supply recovery meets delivery risk</h2>
      <p>Aeora&apos;s near-term view is neutral to slightly bearish, with $87-$95 as a proposed range for the actively traded benchmark, $83-$87 the next support zone, and sustained acceptance below $83 a reason to reassess. The 30 November Phillip report quotes Brent at $90.84 and WTI at $83.08 for 27 November, while a separate paragraph cites $92.57 for Brent. It does not reconcile the contract and date differences, so those references must not be treated as one comparable close.</p>
      <p>ICE&apos;s delayed 30 November screen showed February 2027 Brent at $90.91 and March at $88.43 around 18:59 GMT, roughly $2.48 per barrel of backwardation. This is an intraday snapshot, not settlement or evidence that the curve has recently flattened. January was quoted materially higher near expiry. The shape cautions against assuming that lower outright prices mean physical tightness has disappeared. EIA data show US commercial crude stocks rose about 1.1 million barrels in the week to 20 November, but one weekly change is not a global balance.</p>
      <SignalStrip label="Brent curve / 30 November" items={[{ value: "$90.91", text: "February 2027" }, { value: "$88.43", text: "March 2027" }, { value: "$2.48", text: "Feb minus Mar / per barrel" }]} source="Source: ICE, delayed last trades near 18:59 GMT; intraday, not settlement." />
      <p><strong>Scenarios:</strong> The base case needs continued flows, a manageable inventory trend and price acceptance within the proposed range. A sustained break above $100 accompanied by widening nearby spreads, inventory draws or renewed supply disruption would improve the bullish case; only a stronger, persistent confirmation would make $117-$120 a conditional longer-term objective. Failure to hold $100 weakens that case. A sustained loss of $83, corroborated by rising inventories and weaker spreads, supports downside continuation; a quick reclaim or renewed supply shock challenges it. Quieter headlines after the US election do not by themselves establish a lower risk premium.</p>
      <p>For the mechanics behind this distinction, see our <Link href="/research/crude-oil-crossroads-brent-curve-physical-markets">Brent curve and physical markets study</Link>.</p>
    </section>
    <section><p className="section-kicker">04 / FCPO</p><h2>Inventory pressure before potential recovery</h2>
      <p>Aeora is bearish near term, but open to a medium-term recovery if production slows, inventories fall and demand normalises. MPOB&apos;s preliminary October data show stocks of 3.621 million tonnes, up 3.15% month on month; production was 2.154 million tonnes and exports 1.709 million. Importantly, October exports rose 55.75% from September, so it would be misleading to call that month&apos;s actual export trend weak. Phillip&apos;s table prints 52.50%; the official MPOB comparison is used here.</p>
      <p>Bloomberg reported that Chinese buyers cancelled approximately 50,000-100,000 tonnes of palm olein booked for December through May, citing people familiar with the transactions. Chinese stocks were reported at 1.19 million tonnes on 20 November. These are specific reported cargo cancellations, not a halt in Chinese imports, and their later disposition is not independently established here.</p>
      <StockChart />
      <p>Phillip&apos;s February FCPO price of RM4,286 was a 30 November midday quote; Bernama reported that contract closed at RM4,264. The same report put December at RM4,048 and May 2027 at RM4,491. That dated upward-sloping series is consistent with contango, not evidence of immediate physical tightening. Contract-specific prices should not be mixed with spot palm oil.</p>
      <p><strong>Scenarios:</strong> Continued elevated stocks and a failure around RM4,200 support the near-term bearish base case. A sustained break below support, confirmed by weak exports and rising stocks, would reinforce it; a prompt reclaim weakens that signal. A move to neutral requires repeated stock declines and stabilising exports, while a bullish shift also needs price confirmation and a firmer curve. Weather, biodiesel mandates and relative vegetable-oil prices are possible catalysts, not proof of a drawdown timetable. See also our <Link href="/research/sawit-ecotherm-palm-oil-ai-data-centre-fcpo">earlier FCPO research</Link>.</p>
    </section>
    <section className="multi-cross-market"><p className="section-kicker">05 / CROSS-MARKET</p><h2>Four markets, different drivers</h2>
      <p>Gold and silver share monetary influences, but silver has greater industrial exposure and can diverge. Brent affects biodiesel economics and competing vegetable oils, yet FCPO does not have to follow oil. A stronger dollar and higher real rates can pressure dollar-priced commodities through different channels. Chinese demand matters to silver fabrication, crude consumption and palm oil imports in distinct ways; no single relationship is permanent.</p>
      <h2>What could change our view?</h2><p>Watch real yields, the dollar and gold ETF flows; silver fabrication, recycling and investor positioning; Brent spreads, Gulf shipping and inventory changes; and monthly MPOB stocks, Malaysian exports, Chinese buying and FCPO calendar spreads. No single observation confirms a turning point. The most useful evidence is a combination of price acceptance and a measurable change in fundamentals.</p>
      <h2>Preparation over prediction</h2><p>Gold retains a modestly constructive bias, silver demands patience, Brent remains vulnerable to both supply recovery and disruption, and FCPO needs evidence of inventory relief. These are conditional research frameworks, not fixed destinations.</p>
      <p><strong>Important information:</strong> This publication reflects Aeora Research&apos;s independent market assessment as of 1 December 2026 and is provided for general information and educational purposes only. It does not constitute personalized investment advice or a recommendation to buy or sell any financial instrument. Market outlooks, price zones and scenarios are conditional and subject to change. Trading futures, CFDs and other leveraged instruments involves substantial risk, including possible losses exceeding initial margin. Past market behavior does not guarantee future results.</p>
    </section>
  </>;
}

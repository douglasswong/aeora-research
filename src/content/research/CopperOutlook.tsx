import Image from "next/image";
import Link from "next/link";
import "./copper-outlook.css";

export const copperPoints = [
  "HGH27 was quoted near $5.604/lb in a delayed 7 December snapshot; the 4 December CME settlement was $5.6555/lb.",
  "Aeora's near-term working range is $5.49-$5.76, with $5.88 and $5.42/$5.31 as conditional breakout references.",
  "Shanghai's nearby squeeze, COMEX contango and elevated US stocks describe different locations and delivery dates, not a contradiction.",
  "A proposed 15% refined-copper duty is a policy risk, not an automatically enacted tariff."
] as const;

export const copperSources = [
  { label: "CME: Copper futures settlements, 4 December 2026", href: "https://www.cmegroup.com/markets/metals/base/copper/settlements?videoId=6382901251112" },
  { label: "Yahoo Finance: March 2027 copper fixed-contract price history", href: "https://finance.yahoo.com/quote/HGH27.CMX/history/" },
  { label: "Yahoo Finance: delayed copper futures market snapshot", href: "https://finance.yahoo.com/quote/HG%3DF/history/" },
  { label: "CME: Copper contract specifications and calendar", href: "https://www.cmegroup.com/markets/metals/base/copper/calendar" },
  { label: "White House: Adjusting Imports of Copper into the United States", href: "https://www.whitehouse.gov/presidential-actions/2025/07/adjusting-imports-of-copper-into-the-united-states/" },
  { label: "Reuters report of US exchange stocks, via FXNews, 1 December", href: "https://fxnews.ai/news/copper-us-million-ton-stocks-2026-12-01/" },
  { label: "Shanghai Metals Market: Yangshan warrant premium, 7 December", href: "https://news.metal.com/newscontent/D77WHSIDOB62MZSZJ7YVDRT3NWGIT45L4FJL73Y-import-comparison-moves-higher-imported-copper-premiums-remain-firm-smm-yangshan-spot-copper" },
  { label: "Reuters: Shanghai and London copper, 7 December", href: "https://www.brecorder.com/news/amp/40452425" },
  { label: "China National Bureau of Statistics: November 2026 PMI", href: "https://www.stats.gov.cn/english/PressRelease/202612/t20261201_1965979.html" },
  { label: "ICSG: 23 November 2026 preliminary September data", href: "https://icsg.org/download/2026-11-23-monthly-press-release/" },
  { label: "CFTC: Disaggregated copper futures positions, 1 December", href: "https://www.cftc.gov/sites/default/files/files/dea/cotarchives/2026/futures/other_sf120126.htm" },
  { label: "LME: Official copper prices", href: "https://www.lme.com/en/Market-data/Reports-and-data/LME-Official-Prices" },
  { label: "Federal Reserve: December meeting calendar", href: "https://www.federalreserve.gov/newsevents/2026-December.htm" },
  { label: "US Bureau of Labor Statistics: CPI release schedule", href: "https://www.bls.gov/schedule/news_release/cpi.htm" }
] as const;

const prices = [
  { date: "16 Nov", price: "$6.1025", detail: "Reported close" },
  { date: "25 Nov", price: "$5.4215", detail: "Reported close; $5.3075 intraday low" },
  { date: "4 Dec", price: "$5.6555", detail: "CME official settlement" },
  { date: "7 Dec", price: "$5.604", detail: "Delayed intraday, 7:27 PM MYT" }
] as const;

export function CopperCover({ articleCover = true }: { articleCover?: boolean }) {
  return <figure className="copper-cover" aria-label="Copper market research cover">
    <div className="copper-cover__media"><Image src="/research/copper-hgh27-warehouse-december-2026.png" alt="Illustrative copper sheets and wire coils in an industrial warehouse" fill priority={articleCover} sizes="(max-width: 720px) 100vw, 1200px" /></div>
    <figcaption>Illustrative image for this research note. It does not depict a specific warehouse or exchange inventory.</figcaption>
  </figure>;
}

function PriceTable() {
  return <figure className="copper-panel"><div className="copper-panel__head"><span>HGH27 / USD PER LB</span><h2>Three weeks in one contract</h2><p>Fixed March 2027 observations; the last row is not a closing price.</p></div><div className="copper-table" role="table" aria-label="March 2027 copper price observations"><div className="copper-table__row copper-table__row--header" role="row"><span role="columnheader">Date</span><span role="columnheader">Price</span><span role="columnheader">Observation</span></div>{prices.map(row => <div className="copper-table__row" role="row" key={row.date}><span role="cell">{row.date}</span><strong role="cell">{row.price}</strong><span role="cell">{row.detail}</span></div>)}</div><figcaption>Sources: <a href="https://finance.yahoo.com/quote/HGH27.CMX/history/">Yahoo fixed-contract history</a>, <a href="https://www.cmegroup.com/markets/metals/base/copper/settlements?videoId=6382901251112">CME 4 December settlement</a> and <a href="https://finance.yahoo.com/quote/HG%3DF/history/">Yahoo delayed rolling quote</a>, identified as March at the snapshot. Values may update.</figcaption></figure>;
}

function Structure() {
  return <figure className="copper-panel"><div className="copper-panel__head"><span>MARKET STRUCTURE / DATED SNAPSHOTS</span><h2>One metal, three different signals</h2></div><div className="copper-signals"><div><span>SHANGHAI</span><strong>+$425/t</strong><p>SMM Yangshan warrant premium, 7 Dec. An assessment of nearby import availability.</p></div><div><span>COMEX</span><strong>-5.25c/lb</strong><p>March minus May, 4 Dec. The selected contracts were in contango.</p></div><div><span>US WAREHOUSES</span><strong>1.006m t</strong><p>COMEX plus US-based LME stocks, reported 1 Dec; not global inventories.</p></div></div><figcaption>Sources: <a href="https://news.metal.com/newscontent/D77WHSIDOB62MZSZJ7YVDRT3NWGIT45L4FJL73Y-import-comparison-moves-higher-imported-copper-premiums-remain-firm-smm-yangshan-spot-copper">SMM</a>, <a href="https://whittakertec.com/futures/copper/">COMEX curve data</a> and <a href="https://fxnews.ai/news/copper-us-million-ton-stocks-2026-12-01/">Reuters figures via FXNews</a>. Different locations, tenors and observation times.</figcaption></figure>;
}

export function CopperOutlook() {
  return <div className="copper-article">
    <p className="research-article__lead">COMEX March 2027 copper traded near $5.604/lb in a delayed 7 December snapshot at 7:27 PM MYT. Aeora&apos;s near-term view is range-bound, with tariff-driven two-way risk. The contract reflects both global copper and the US premium: nearby metal is costly in parts of China, while US exchange warehouses hold a large stockpile.</p>
    <div className="copper-take"><span>AEORA DESK VIEW / 7 DECEMBER 2026</span><strong>Range-bound, with tariff-driven two-way risk</strong><p>Working range: $5.49-$5.76/lb. A sustained settlement above $5.76 with LME confirmation improves the recovery case; a close below $5.49 with a shrinking US premium shifts attention to $5.42 and $5.31.</p></div>
    <section><p className="section-kicker">01 / PRICE ACTION</p><h2>From the November sell-off to a partial recovery</h2>
      <p>Yahoo Finance&apos;s delayed copper snapshot, identified as March 2027, showed about <strong>$5.604/lb at 7:27 PM Malaysia time on 7 December</strong>. It is an intraday indication, not an official close. CME settled HGH27 at $5.6555 on 4 December. In the fixed March contract, the reported close fell from $6.1025 on 16 November to $5.4215 on 25 November, when the intraday low reached $5.3075. The subsequent recovery has not erased the earlier decline. <a href="https://finance.yahoo.com/quote/HGH27.CMX/history/">Fixed-contract history</a> | <a href="https://www.cmegroup.com/markets/metals/base/copper/settlements?videoId=6382901251112">CME settlement</a> | <a href="https://finance.yahoo.com/quote/HG%3DF/history/">Delayed snapshot</a>.</p>
      <PriceTable />
      <p>The $5.49-$5.76 working range accommodates the 4 December intraday test near $5.49 and the late-November high near $5.76; it is a desk framework rather than a statistically guaranteed boundary. An intraday print beyond either edge is not the same as a settlement or close beyond it.</p>
    </section>
    <section><p className="section-kicker">02 / THE CURVE</p><h2>A global market with local bottlenecks</h2>
      <p>On 4 December, March settled at $5.6555 and May at $5.7080: March was 5.25 cents/lb below May. This selected spread is contango, consistent with a market willing to price deferred delivery above March; it does not prove that every regional physical market is loose. CME also lists an April contract between them. <a href="https://www.cmegroup.com/markets/metals/base/copper/settlements?videoId=6382901251112">CME settlement table</a>.</p>
      <p>The <a href="https://www.lme.com/en/Market-data/Reports-and-data/LME-Official-Prices">LME&apos;s 4 December official offers</a> were $12,106.50 per tonne for cash and $12,175 for three months, a $68.50/t cash discount. The LME cash and three-month prompts, US March and May deliveries, and Shanghai contracts differ in location, delivery date, unit and quote time. Converting pounds to tonnes alone does not make them a matched US premium: freight, insurance, financing, taxes and timing matter.</p>
      <Structure />
      <p>Reuters reported that the Shanghai December contract traded <strong>8,300 yuan/t above February</strong> at its 7 December snapshot. That nearby backwardation signals urgency around a specific location and approaching delivery period, not a reliable forecast for every subsequent month. Later the same day, <a href="https://news.metal.com/newscontent/D77WHSIDOB62MZSZJ7YVDRT3NWGIT45L4FJL73Y-import-comparison-moves-higher-imported-copper-premiums-remain-firm-smm-yangshan-spot-copper">SMM assessed the Yangshan warrant premium at $425/t</a>, while noting weaker domestic spot premiums and softer demand for registered bills of lading. Follow the premium and the Shanghai spread after the contract roll before assuming the squeeze persists. <a href="https://www.brecorder.com/news/amp/40452425">Reuters Shanghai snapshot</a>.</p>
    </section>
    <section><p className="section-kicker">03 / TARIFF AND STOCKS</p><h2>The US premium is the swing factor</h2>
      <p>Exchange data reported by Reuters on 1 December put combined US COMEX and US-based LME copper stocks at <strong>1,006,114 tonnes</strong>: 731,914 tonnes in COMEX and 274,200 tonnes in US LME warehouses. This is a dated exchange-stock measure, not all US inventory or a measure of metal immediately offered for sale. Some US LME warehouse metal can remain in bond; warehouse location alone does not establish customs status. <a href="https://fxnews.ai/news/copper-us-million-ton-stocks-2026-12-01/">Reuters figures via FXNews</a>.</p>
      <p>The <a href="https://www.whitehouse.gov/presidential-actions/2025/07/adjusting-imports-of-copper-into-the-united-states/">July 2025 White House proclamation</a> imposed duties on specified semi-finished products and derivatives, while directing a review of whether a recommended 15% refined-copper duty from January 2027 was warranted. A 30% rate from 2028 was also recommended. As of this research cutoff, we found no subsequent confirmed proclamation imposing that proposed refined-copper rate; this is not proof that a later announcement cannot occur. Check the <a href="https://www.federalregister.gov/">Federal Register</a> and White House before acting.</p>
      <p>If enacted, a refined-copper duty could support the US replacement-cost premium, though existing inventories and exemptions could limit or delay the effect. A delay or rejection could reduce the incentive to hold metal for a tariff premium and encourage exports if arbitrage covers freight and other costs. Neither outcome guarantees a particular HGH27 direction: London prices can move at the same time.</p>
    </section>
    <section><p className="section-kicker">04 / FUNDAMENTALS</p><h2>Mine tightness is not the same as a refined deficit</h2>
      <p><a href="https://icsg.org/download/2026-11-23-monthly-press-release/">ICSG&apos;s 23 November release</a> estimated world mine output down 0.9% year on year in January-September 2026, yet an apparent refined surplus of 222,000 tonnes over that period. More secondary supply and refinery output, accumulated stocks and weak or uneven usage can coexist with scarce concentrates. The apparent balance excludes changes in some unreported Chinese inventories; it is preliminary, not a real-time count of deliverable metal everywhere.</p>
      <p>China&apos;s official November <a href="https://www.stats.gov.cn/english/PressRelease/202612/t20261201_1965979.html">manufacturing PMI and new-orders index were both 49.4</a>, below the 50 expansion threshold. Tight nearby availability therefore does not automatically imply accelerating end-use demand. For positioning, the <a href="https://www.cftc.gov/sites/default/files/files/dea/cotarchives/2026/futures/other_sf120126.htm">CFTC disaggregated futures-only report</a> shows managed money net long 18,341 COMEX copper contracts on 1 December, versus 28,692 on 17 November, according to the <a href="https://swiftedge.uk/copper/cot">historical COT series</a>. Those positions cover all maturities, not only HGH27, and cannot isolate why prices moved.</p>
    </section>
    <section><p className="section-kicker">05 / MARCH OUTLOOK</p><h2>Levels need a confirming market</h2>
      <div className="copper-scenarios"><div><span>BASE CASE</span><strong>$5.49-$5.76</strong><p>Range trading while policy remains unresolved and no sustained break is confirmed. A closing break invalidates the range assumption.</p></div><div><span>UPSIDE ALTERNATIVE</span><strong>Above $5.76</strong><p>A settlement above the level with LME confirmation brings $5.88 into view. A failed hold or a collapsing US premium weakens the signal.</p></div><div><span>DOWNSIDE ALTERNATIVE</span><strong>Below $5.49</strong><p>A close below support alongside a shrinking US premium puts $5.42 and $5.31 back in focus. A swift reclaim or renewed physical squeeze challenges it.</p></div></div>
      <p>These are conditional research levels, not orders, probabilities or guaranteed support. A stronger Shanghai premium can support sentiment but does not automatically translate into an equal COMEX rally. Compare like-for-like spreads and monitor positioning and inventory changes rather than relying on one print.</p>
    </section>
    <section><p className="section-kicker">06 / WHAT TO WATCH</p><h2>Catalysts and contract mechanics</h2>
      <ul><li><strong>US policy:</strong> any refined-copper tariff announcement, effective date, exemptions and customs treatment.</li><li><strong>Inventory and regional prices:</strong> COMEX and US LME stocks, US-LME comparable spreads, Yangshan warrants and Shanghai spreads after the roll.</li><li><strong>Fed:</strong> the 8-9 December FOMC meeting; its scheduled 2:00 PM ET announcement on 9 December is <strong>3:00 AM MYT on 10 December</strong>. <a href="https://www.federalreserve.gov/newsevents/2026-December.htm">Federal Reserve calendar</a>.</li><li><strong>US CPI:</strong> November CPI is scheduled for 8:30 AM ET on 10 December, or <strong>9:30 PM MYT on 10 December</strong>. <a href="https://www.bls.gov/schedule/news_release/cpi.htm">BLS schedule</a>.</li></ul>
      <p>HGH27 is a physically deliverable 25,000-pound contract. The minimum price fluctuation of $0.0005/lb is $12.50 per contract; a one-cent move is $250. CME lists <strong>26 February 2027 as first notice</strong> and <strong>29 March 2027 as last trade</strong>, exchange dates. Traders who cannot accept delivery should check their broker&apos;s earlier liquidation or rollover deadlines. <a href="https://www.cmegroup.com/markets/metals/base/copper/calendar">CME calendar</a> | <a href="https://www.cmegroup.com/markets/metals/base/copper/specs?videoId=6389199781112">contract specifications</a>.</p>
      <p>For a broader view of regional delivery risk, see Aeora&apos;s <Link href="/research/why-tanker-freight-matters-for-oil-prices">research on freight and delivered commodity costs</Link>. Futures are leveraged and can produce losses exceeding initial margin. This note is general research and education, not personalised investment advice or a recommendation to trade.</p>
    </section>
  </div>;
}

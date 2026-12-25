import Image from "next/image";
import Link from "next/link";
import { RecapReveal } from "@/components/RecapReveal";
import "./trading-recap-2026.css";

export const tradingRecapPoints = [
  "Nasdaq was the account's leading contributor, followed by gold, despite gold being our initial focus.",
  "Brent was a losing market for the account, with financing costs adding materially to the loss.",
  "The 24 December report shows about $60,036 after swap and displayed commission, before any other applicable costs.",
  "Profit factor and absolute profit answer different questions; neither alone measures risk or predicts future outcomes."
] as const;

export const tradingRecapSources = [
  { label: "CME Group: Proper position size", href: "https://www.cmegroup.com/education/courses/trade-and-risk-management/proper-position-size" },
  { label: "CME Group: Brent crude product overview", href: "https://www.cmegroup.com/education/courses/introduction-to-energy/introduction-to-crude-oil/brent-crude-product-overview" },
  { label: "SEC Investor.gov: Understanding performance claims", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-47" },
  { label: "Bank Negara Malaysia: Exchange rates", href: "https://data.bnm.gov.my/dashboards/exchange-rates" }
] as const;

const contributions = [
  { name: "NAS100", value: 21362.98 },
  { name: "Gold", value: 20074.87 },
  { name: "S&P 500", value: 9967.40 },
  { name: "Bitcoin", value: 7979.54 },
  { name: "Silver", value: 3912.45 }
] as const;

const factors = [
  { name: "HG Mar 27", value: 50.12 }, { name: "Bitcoin", value: 50.12 },
  { name: "S&P 500", value: 39.72 }, { name: "NAS100", value: 10.70 },
  { name: "NVIDIA", value: 9.20 }, { name: "#SPCX", value: 9.09 },
  { name: "Silver", value: 2.78 }, { name: "Gold", value: 1.52 },
  { name: "EUR/USD", value: 1.30 }, { name: "HG Dec 26", value: 0.99 },
  { name: "Brent", value: 0.79 }, { name: "USD/JPY", value: 0.64 }
] as const;

const marketMarks: Record<string, { label: string; tone: string }> = {
  "NAS100": { label: "100", tone: "nasdaq" },
  "S&P 500": { label: "500", tone: "sp500" },
  "Bitcoin": { label: "\u20bf", tone: "bitcoin" },
  "Gold": { label: "Au", tone: "gold" },
  "Silver": { label: "Ag", tone: "silver" },
  "HG Mar 27": { label: "Cu", tone: "copper" },
  "HG Dec 26": { label: "Cu", tone: "copper" },
  "NVIDIA": { label: "NV", tone: "nvidia" },
  "#SPCX": { label: "SX", tone: "equity" },
  "EUR/USD": { label: "EU", tone: "currency" },
  "USD/JPY": { label: "JP", tone: "currency" },
  "Brent": { label: "B", tone: "brent" }
};

function BarChart({ title, subtitle, data, max, dollars, note }: {
  title: string; subtitle: string; data: readonly { name: string; value: number }[];
  max: number; dollars?: boolean; note: string;
}) {
  return <RecapReveal kind="chart"><figure className="recap-chart">
    <div className="recap-chart__head"><span>ONE ACCOUNT / 24 DECEMBER 2026</span><h3>{title}</h3><p>{subtitle}</p></div>
    <div className="recap-chart__rows">{data.map((item) => <div className="recap-chart__row" key={item.name}>
      <span className="recap-chart__label"><span className={`recap-market-mark recap-market-mark--${marketMarks[item.name].tone}`} aria-hidden="true">{marketMarks[item.name].label}</span><span>{item.name}</span></span><div className="recap-chart__track" aria-hidden="true"><div className={item.value < 0 ? "recap-chart__bar recap-chart__bar--loss" : "recap-chart__bar"} style={{ width: `${Math.abs(item.value) / max * 100}%` }} /></div>
      <strong>{dollars ? `${item.value < 0 ? "−" : "+"}$${Math.abs(item.value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : item.value.toFixed(2)}</strong>
    </div>)}</div><figcaption>{note}</figcaption>
  </figure></RecapReveal>;
}

export function TradingRecapCover({ articleCover = true }: { articleCover?: boolean }) {
  return <figure className="recap-cover"><div className="recap-cover__image"><Image src="/research/2026-trading-recap-cover.png" alt="Illustrative research desk with a notebook and an out-of-focus market screen" fill sizes="(max-width: 720px) 100vw, 1200px" priority={articleCover} /></div><figcaption>Illustrative image. Screen graphics do not depict the account&apos;s trades or performance.</figcaption></figure>;
}

export function TradingRecap2026() {
  return <div className="recap-body">
      <p className="recap-intro">The most useful part of a trading record is not the largest number in it. It is understanding how a view became a position, how that position was managed and whether the outcome justified the risk and costs taken along the way.</p>
      <p>Our 2026 review centres on one Aeora-associated outright trading account. Gold was the market we expected to lead. Nasdaq ended up contributing more. Brent, meanwhile, was one of our strongest research convictions but a losing market for the account.</p>
      <p>That contrast captures the year better than any single figure. A good idea still has to survive its entry, position size, financing costs and the path the market takes along the way.</p>
      <div className="recap-note"><strong>About this review.</strong> This review covers one Aeora outright trading account involving company funds and capital from investors and funders. It reflects 2026 trading activity through 24 December. Results are unaudited and specific to this account; past performance does not guarantee future results.</div>

      <section><p className="section-kicker">01 / THE PROCESS</p><h2>From a market view to a position</h2>
        <p>Our work begins with research: what is changing, what the market expects and where the balance of risk may be asymmetric. But the thesis is only the starting point. Timing, position size, financing and the ability to adjust exposure determine how an idea is experienced in an account.</p>
        <RecapReveal kind="process"><div className="recap-process"><span>01 <strong>Research</strong></span><span>02 <strong>Accumulate</strong></span><span>03 <strong>Manage</strong></span><span>04 <strong>Distribute</strong></span><span>05 <strong>Realise</strong></span><span>06 <strong>Review</strong></span></div></RecapReveal>
        <p>These are directional trades rather than a claim that every position was market making. Markets can move against a view for extended periods. A price eventually reaching a target does not by itself show that the account held the right size, could withstand the path or exited profitably.</p>
      </section>

      <section><p className="section-kicker">02 / INDEX POSITIONING</p><h2>Nasdaq: the hardest part was not the thesis</h2>
        <p>Our working view was that an extended technology rally could become vulnerable to a valuation and positioning reset. We were looking for a <strong>correction of roughly 10–15%</strong>, not assuming the start of a permanent bear market. An index can keep rising long after a bearish thesis starts to look convincing.</p>
        <p>Shorting an index requires particular care because the size of an adverse move and the time spent waiting can be as important as eventual direction. We built exposure selectively and managed positions in stages, looking for a meaningful correction rather than trying to call the exact top.</p>
        <p>We applied a related view to the S&amp;P 500 with a more conservative allocation. Its composition differs from the Nasdaq 100, but the exposures can be correlated. A second index position may reinforce the same portfolio risk rather than diversify it, so we considered both positions together rather than simply comparing their eventual profits.</p>
        <RecapReveal kind="quote"><blockquote>Conviction can explain why we look at a trade. It cannot, on its own, tell us how much risk to carry.</blockquote></RecapReveal>
      </section>

      <section><p className="section-kicker">03 / PRECIOUS METALS</p><h2>Gold: a strong view, a more difficult path</h2>
        <p>Gold was one of our strongest fundamental focuses and the market we initially expected to lead. Rate expectations, real yields, the US dollar and demand for defensive assets all formed part of the broader context. None works as a fixed rule, and sharp countertrend moves can test a position before the thesis has played out.</p>
        <p>We looked for opportunities to build bearish exposure during recoveries. The $4,500–$4,700 area was one zone in our working thesis, with $3,950 or lower as a downside reference. These were research levels, not a claim that every position was opened or closed at those prices. Gold can reverse quickly, so the size of each position mattered as much as the direction.</p>
        <p>Silver expressed a related precious-metals idea with its own volatility and industrial-demand exposure. Correlation does not make the two instruments identical, and it does not make simultaneous exposures independent diversification. Size and combined risk matter.</p>
      </section>

      <section><p className="section-kicker">04 / BITCOIN</p><h2>Waiting for the next opportunity</h2>
        <p>We identified two periods of bearish Bitcoin positioning: an early-year opportunity and another extended positioning window later in the year. Around the second opportunity, our working view focused on the <strong>$80,000 area</strong> and the possibility of a move <strong>below $60,000</strong>. Rather than maintain the same exposure continuously, we waited for conditions where the potential move justified taking risk again. Those levels describe the thesis, not a record of specific executions.</p>
        <p>Crypto trades around the clock and can move quickly when liquidity changes. Leverage adds another layer of risk. It would be tempting to explain every sharp move as a liquidation event, but that requires supporting data rather than hindsight. For 2027, any downside level should be framed as a conditional scenario, not a promised outcome.</p>
      </section>

      <section><p className="section-kicker">05 / THE LOSS</p><h2>Brent: where conviction met execution</h2>
        <p>Brent was a significant research focus and a disappointing trading result. A view on oil can be shaped by supply decisions, inventories, geopolitical developments and the market&apos;s changing risk premium. Even a plausible fundamental argument can struggle against the path of price, the timing of entries and financing costs.</p>
        <p>An earlier 22 December instrument summary showed a trading loss of <strong>$2,467.20</strong> before swap. A further <strong>$1,701.39</strong> in swap brought that result to <strong>−$4,168.59</strong>; displayed commission was zero, though other costs may apply. Financing was an important part of the outcome, not an afterthought. The later 24 December report also shows Brent as a losing market.</p>
        <p>A loss does not prove a thesis was wrong, just as a profit does not prove a thesis was right. We need to examine the original decision, the exposure carried and the information available at the time rather than explaining every reversal after the fact.</p>
      </section>

      <section><p className="section-kicker">06 / ACCOUNT SNAPSHOT</p><h2>Where the reported contributions came from</h2>
        <p>Nasdaq, gold and the S&amp;P 500 led the markets shown below, while Bitcoin and silver also made meaningful contributions. The bars show the size of each reported result, not the risk taken to achieve it.</p>
        <BarChart title="Five leading market contributions" subtitle="USD / figures displayed in the 24 December report" data={contributions} max={21362.98} dollars note="Source: Internal MT5 summary report, 24 December 2026. Selected markets; other costs may apply." />
        <p>Our trading also included NVIDIA, currencies and high-grade copper. In NVIDIA, the focus was on valuation, defining where the idea would be challenged and taking profits as the market moved. Copper remained a smaller area of activity and a research priority for 2027. The March contract contributed positively, while the December contract recorded a small loss.</p>
      </section>

      <section><p className="section-kicker">07 / TRADE ECONOMICS</p><h2>Profit factor and profit are different measures</h2>
        <p>Profit factor is gross trading profits divided by the absolute value of gross trading losses, using a defined period and method. It is not win rate, return on capital, drawdown, a Sharpe ratio or a measure of how safely a strategy can be scaled.</p>
        <BarChart title="Profit factor by market" subtitle="24 December report / a different perspective from absolute profit" data={factors} max={50.12} note="Source: Internal MT5 summary report, 24 December 2026." />
        <p>A market can generate a high profit factor on relatively little absolute profit; a larger contribution can come with a lower ratio. Neither observation proves that trading less caused a better outcome. The next step is to compare the figures with trade counts, costs and risk rather than treating the ratio as a verdict.</p>
      </section>

      <section><p className="section-kicker">08 / THE ACCOUNT</p><h2>Summary</h2>
        <p>The account&apos;s reported result brings the year&apos;s winning and losing trades together, then accounts for swap charges.</p>
        <RecapReveal kind="summary"><figure className="recap-summary" aria-label="Reported trading profit and loss through 24 December 2026">
          <header className="recap-summary__header"><span>ONE ACCOUNT / 24 DECEMBER 2026</span><strong>Trading P&amp;L</strong><small>USD, with illustrative MYR equivalents</small></header>
          <dl className="recap-summary__gross">
            <div><dt>Gross profits</dt><dd className="recap-summary__positive"><strong className="recap-summary__number">+$133,656.14</strong><span>Approx. RM554,873</span></dd></div>
            <div><dt>Gross losses</dt><dd className="recap-summary__negative"><strong className="recap-summary__number">−$70,968.87</strong><span>Approx. −RM294,627</span></dd></div>
          </dl>
          <dl className="recap-summary__adjustments">
            <div><dt>Trading P&amp;L before swap</dt><dd><strong className="recap-summary__number">+$62,687.27</strong><span>Approx. RM260,246</span></dd></div>
            <div><dt>Swap charges</dt><dd><strong className="recap-summary__number">−$2,651.49</strong><span>Approx. −RM11,008</span></dd></div>
          </dl>
          <div className="recap-summary__total"><div><span>Trading P&amp;L after swap</span><strong className="recap-summary__number">$60,035.78</strong><small>Approx. RM249,239</small></div><p>Displayed commission: $0.00<br />Before any other applicable costs</p></div>
          <figcaption>MYR amounts are illustrative, using <a href="https://data.bnm.gov.my/dashboards/exchange-rates" target="_blank" rel="noreferrer">Bank Negara Malaysia&apos;s 24 December 2026, 12:00 middle rate</a> of USD1 = RM4.1515. They are not actual conversions or the sum of individual trade-date MYR values.</figcaption>
        </figure></RecapReveal>
        <p>This is historical trading P&amp;L, not an account return. It does not show the full effect of open positions or the account-level risks taken to achieve it.</p>
      </section>

      <section><p className="section-kicker">09 / WHAT COMES NEXT</p><h2>What we will carry into 2027</h2>
        <p>Research produces a thesis. Position sizing determines the exposure. Execution translates the thesis into an outcome. Review tests whether the original process was sound and whether it can be improved. The Brent loss makes that review as important as the winning trades.</p>
        <p>Our research priorities include US equity indices, precious metals, copper, Bitcoin, energy and selective FX opportunities. We will focus on measuring correlated exposure, financing and the decisions around entry and exit. These are areas to monitor, not a promise of returns.</p>
        <p>For further analysis and discussion of market structure and trading processes, explore <Link href="/research">Aeora Research</Link>.</p>
      </section>
      <section className="recap-collaboration" aria-label="Research collaboration">
        <p className="section-kicker">WORK WITH AEORA</p>
        <h2>Explore opportunities together</h2>
        <p>Interested in research collaboration or exploring opportunities with Aeora in 2027? Connect with our team to start a conversation.</p>
        <Link href="/#connect">Connect with Aeora <span aria-hidden="true">→</span></Link>
      </section>
      <p className="recap-disclosure">For educational purposes only, not investment advice or an invitation to invest. Trading can result in substantial losses. The figures presented are unaudited, based on supplied material and period-specific; past performance does not guarantee future results.</p>
    </div>;
}

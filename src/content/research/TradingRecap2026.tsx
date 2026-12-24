import Image from "next/image";
import Link from "next/link";
import "./trading-recap-2026.css";

export const tradingRecapPoints = [
  "The account screenshots show Nasdaq and gold as the leading displayed contributions, though two screens show different amounts.",
  "Brent was a losing position in the supplied history, with financing costs adding materially to the loss.",
  "Profit factor and total profit answer different questions; neither alone measures risk or predicts future outcomes.",
  "The figures are historical and unaudited. The reporting period, full statement and cost treatment remain unreconciled."
] as const;

export const tradingRecapSources = [
  { label: "CME Group: Proper position size", href: "https://www.cmegroup.com/education/courses/trade-and-risk-management/proper-position-size" },
  { label: "CME Group: Brent crude product overview", href: "https://www.cmegroup.com/education/courses/introduction-to-energy/introduction-to-crude-oil/brent-crude-product-overview" },
  { label: "SEC Investor.gov: Understanding performance claims", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-47" }
] as const;

const contributions = [
  { name: "NAS100", value: 21233.19 },
  { name: "Gold", value: 19360.65 },
  { name: "S&P 500", value: 9967.40 },
  { name: "Bitcoin", value: 7979.54 },
  { name: "Silver", value: 3902.35 },
  { name: "NVIDIA", value: 1379.70 },
  { name: "EUR/USD", value: 1248.97 },
  { name: "HG Mar 27", value: 1205.34 },
  { name: "Brent", value: -4168.59 }
] as const;

const factors = [
  { name: "HG Mar 27", value: 50.12 }, { name: "Bitcoin", value: 50.12 },
  { name: "S&P 500", value: 39.72 }, { name: "NAS100", value: 10.64 },
  { name: "NVIDIA", value: 9.20 }, { name: "#SPCX", value: 9.09 },
  { name: "Silver", value: 2.78 }, { name: "Gold", value: 1.50 },
  { name: "EUR/USD", value: 1.30 }, { name: "HG Dec 26", value: 0.99 },
  { name: "Brent", value: 0.79 }, { name: "USD/JPY", value: 0.64 }
] as const;

function BarChart({ title, subtitle, data, max, dollars, note }: {
  title: string; subtitle: string; data: readonly { name: string; value: number }[];
  max: number; dollars?: boolean; note: string;
}) {
  return <figure className="recap-chart">
    <div className="recap-chart__head"><span>ACCOUNT SNAPSHOT / UNRECONCILED</span><h3>{title}</h3><p>{subtitle}</p></div>
    <div className="recap-chart__rows">{data.map((item) => <div className="recap-chart__row" key={item.name}>
      <span>{item.name}</span><div className="recap-chart__track" aria-hidden="true"><div className={item.value < 0 ? "recap-chart__bar recap-chart__bar--loss" : "recap-chart__bar"} style={{ width: `${Math.abs(item.value) / max * 100}%` }} /></div>
      <strong>{dollars ? `${item.value < 0 ? "−" : "+"}$${Math.abs(item.value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : item.value.toFixed(2)}</strong>
    </div>)}</div><figcaption>{note}</figcaption>
  </figure>;
}

export function TradingRecapCover({ articleCover = true }: { articleCover?: boolean }) {
  return <figure className="recap-cover"><div className="recap-cover__image"><Image src="/research/2026-trading-recap-cover.png" alt="Illustrative research desk with a notebook and an out-of-focus market screen" fill sizes="(max-width: 720px) 100vw, 1200px" priority={articleCover} /></div><figcaption>Illustrative image. Screen graphics do not depict the account&apos;s trades or performance.</figcaption></figure>;
}

export function TradingRecap2026() {
  return <div className="recap-body">
      <p className="recap-intro">The most useful part of a trading record is not the largest number in it. It is understanding how a view became a position, how that position was managed and whether the outcome justified the risk and costs taken along the way.</p>
      <p>Our 2026 review centres on one Aeora-associated trading account. Nasdaq emerged as the leading contributor in the supplied platform snapshot, even though gold had been expected to lead. Brent, one of our most closely watched markets, was a disappointment. The lesson is less about predicting every move than about how conviction translates into exposure and execution.</p>
      <div className="recap-note"><strong>About the figures.</strong> This review is based on management&apos;s account and supplied MT5 screenshots. The intended reporting period is 2026 YTD through 22 December; the filters, complete deal history and account-wide total have not been reconciled. Figures are unaudited, specific to one account and do not represent company-wide results. See the chart notes for differences between screenshots.</div>

      <section><p className="section-kicker">01 / THE PROCESS</p><h2>From a market view to a position</h2>
        <p>Our work begins with research: what is changing, what the market expects and where the balance of risk may be asymmetric. But the thesis is only the starting point. Timing, position size, financing and the ability to adjust exposure determine how an idea is experienced in an account.</p>
        <div className="recap-process"><span>01 <strong>Research</strong></span><span>02 <strong>Accumulate</strong></span><span>03 <strong>Manage</strong></span><span>04 <strong>Distribute</strong></span><span>05 <strong>Realise</strong></span><span>06 <strong>Review</strong></span></div>
        <p>These are directional trades rather than a claim that every position was market making. Markets can move against a view for extended periods. A price eventually reaching a target does not by itself show that the account held the right size, could withstand the path or exited profitably.</p>
      </section>

      <section><p className="section-kicker">02 / INDEX POSITIONING</p><h2>Nasdaq: the hardest part was not the thesis</h2>
        <p>Our working view was that an extended technology rally could become vulnerable to a valuation and positioning reset. That did not mean assuming a permanent bear market. The opportunity was a potential repricing within a market capable of rallying further and for longer than expected.</p>
        <p>Shorting an index requires particular care because the size of an adverse move and the time spent waiting can be as important as eventual direction. Management recalls building exposure selectively and managing positions in stages. The complete deal history is still needed to establish exact entries, exits, holding periods and hedges.</p>
        <p>We applied a related view to the S&amp;P 500. Its composition differs from the Nasdaq 100, but the exposures can be correlated. A second index position may reinforce the same portfolio risk rather than diversify it. We should assess both positions together, not simply compare their eventual profits.</p>
        <blockquote>Conviction can explain why we look at a trade. It cannot, on its own, tell us how much risk to carry.</blockquote>
      </section>

      <section><p className="section-kicker">03 / PRECIOUS METALS</p><h2>Gold: a strong view, a more difficult path</h2>
        <p>Gold was one of our strongest fundamental focuses and the market we initially expected to lead. Rate expectations, real yields, the US dollar and demand for defensive assets all formed part of the broader context. None works as a fixed rule, and sharp countertrend moves can test a position before the thesis has played out.</p>
        <p>The supplied screenshots suggest substantial realised activity, but the two gold totals do not match. Before treating an entry, price level or outcome as definitive, we need the broker instrument series and full position history. A CFD quote is not automatically identical to a spot or exchange futures price.</p>
        <p>Silver expressed a related precious-metals idea with its own volatility and industrial-demand exposure. Correlation does not make the two instruments identical, and it does not make simultaneous exposures independent diversification. Size and combined risk matter.</p>
      </section>

      <section><p className="section-kicker">04 / BITCOIN</p><h2>Waiting for the next opportunity</h2>
        <p>Management recalls two distinct periods of bearish Bitcoin positioning. The screenshots show selected BTCUSD sell positions and a reported contribution, but do not establish the full timing, the duration of accumulation or every proposed historical price in our working notes.</p>
        <p>Crypto trades around the clock and can move quickly when liquidity changes. Leverage adds another layer of risk. It would be tempting to explain every sharp move as a liquidation event, but that requires supporting data rather than hindsight. For 2027, any downside level should be framed as a conditional scenario, not a promised outcome.</p>
      </section>

      <section><p className="section-kicker">05 / THE LOSS</p><h2>Brent: where conviction met execution</h2>
        <p>Brent was a significant research focus and a disappointing trading result. A view on oil can be shaped by supply decisions, inventories, geopolitical developments and the market&apos;s changing risk premium. Even a plausible fundamental argument can struggle against the path of price, the timing of entries and financing costs.</p>
        <p>The supplied Brent history screen shows trading profit of <strong>−$2,467.20</strong>, swap of <strong>−$1,701.39</strong> and a displayed balance of <strong>−$4,168.59</strong>, with zero commission shown. That screenshot is not a complete independent reconciliation, and other charges may apply. It does, however, make financing an important part of the review.</p>
        <p>A loss does not prove a thesis was wrong, just as a profit does not prove a thesis was right. We need to examine the original decision, the exposure carried and the information available at the time rather than explaining every reversal after the fact.</p>
      </section>

      <section><p className="section-kicker">06 / ACCOUNT SNAPSHOT</p><h2>Where the reported contributions came from</h2>
        <p>The selected figures below reproduce amounts visible in the supplied MT5 screenshots. They are not a complete account ranking: the filter and full history are not established, and the amounts for some smaller symbols are missing. The bars show the magnitude of the displayed values, not risk or return.</p>
        <BarChart title="Selected reported contributions" subtitle="USD / positive and negative figures use the same magnitude scale" data={contributions} max={21233.19} dollars note="Source: user-supplied MT5 screenshots. The symbol chart reports NAS100 $21,233.19 and gold $19,360.65; separate history screenshots show $21,222.52 and $19,331.17 after displayed swap. The cause and whether filters match remain unknown. HG Dec 26, USD/JPY and other amounts are not quantified here; other costs may apply." />
        <p>The other reported positions included NVIDIA, currencies and high-grade copper. Copper should not be presented as just the profitable March contract: the December contract also appears in the screenshot with a loss, and the combined amount requires the complete statement. For individual equities, execution dates and corporate-action adjustments need their own checks.</p>
      </section>

      <section><p className="section-kicker">07 / TRADE ECONOMICS</p><h2>Profit factor and profit are different measures</h2>
        <p>Profit factor is gross trading profits divided by the absolute value of gross trading losses, using a defined period and method. It is not win rate, return on capital, drawdown, a Sharpe ratio or a measure of how safely a strategy can be scaled.</p>
        <BarChart title="Profit factor shown by MT5" subtitle="Displayed values / gross gains, losses and sample counts not independently recalculated" data={factors} max={50.12} note="Source: user-supplied MT5 profit-factor screenshot. Both HG Mar 27 and Bitcoin display 50.12; the underlying calculation and sample sizes have not been verified. A high value can be affected by a small loss denominator or limited observations." />
        <p>A market can generate a high profit factor on relatively little absolute profit; a larger contribution can come with a lower ratio. Neither observation proves that trading less caused a better outcome. The next step is to compare the figures with trade counts, costs and risk rather than treating the ratio as a verdict.</p>
      </section>

      <section><p className="section-kicker">08 / THE ACCOUNT</p><h2>What the reported total does and does not say</h2>
        <p>The management brief reports <strong>$64,409.62</strong> of trading profit before swap, <strong>−$2,643.48</strong> in swap and <strong>$61,766.14</strong> after that stated swap, before any other applicable costs. Those account-wide totals are supplied figures, not independently verified from a complete statement. The source screenshots provided so far do not reconcile the full account total.</p>
        <p>Deposits and withdrawals are capital flows, not trading P&amp;L. A balance by itself is not a basis for calculating return on investment, and withdrawals are not necessarily distributions of profit. We have not calculated an ROI, annualised return or maximum drawdown.</p>
      </section>

      <section><p className="section-kicker">09 / WHAT COMES NEXT</p><h2>What we will carry into 2027</h2>
        <p>Research produces a thesis. Position sizing determines the exposure. Execution translates the thesis into an outcome. Review tests whether the original process was sound and whether it can be improved. That includes paying attention to losses, not just attractive screenshots.</p>
        <p>Our research priorities include US equity indices, precious metals, copper, Bitcoin, energy and selective FX opportunities. We will focus on measuring correlated exposure, financing and the decisions around entry and exit. These are areas to monitor, not a promise of returns.</p>
        <p>For further analysis and discussion of market structure and trading processes, explore <Link href="/research">Aeora Research</Link>.</p>
      </section>
      <p className="recap-disclosure">For educational purposes only, not investment advice or an invitation to invest. Trading can result in substantial losses. The figures presented are unaudited, based on supplied material and period-specific; past performance does not guarantee future results.</p>
    </div>;
}

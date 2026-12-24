import {
  AUTHORITY_RESOURCES,
  SEO_AUTHORITY_PUBLISHED_AT
} from "@/lib/seo-authority";

export type ResearchArticle = {
  slug: string;
  /**
   * Durable counter key. Keep this stable if an article slug changes so its
   * qualified-view total remains attached to the same editorial work.
   */
  viewId: string;
  title: string;
  subtitle?: string;
  displayTitle?: string;
  shortTitle: string;
  description: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  modifiedAt?: string;
  displayDate: string;
  readingTime: string;
  noteNumber: string;
  seoTitle?: string;
  openGraphTitle?: string;
  openGraphDescription?: string;
  tags?: readonly string[];
  socialImage?: string;
  socialImageWidth?: number;
  socialImageHeight?: number;
  contentType?: "research" | "guide";
  draft?: boolean;
};

export const RESEARCH_ARTICLES: readonly ResearchArticle[] = [
  {
    slug: "aeora-2026-prop-desk-trading-recap",
    viewId: "research-014",
    title: "2026 Outright Trading Recap",
    shortTitle: "2026 Outright Trading Recap",
    subtitle: "A closer look at one account's trading decisions",
    description: "From Nasdaq and gold to Bitcoin and Brent, a reflection on how conviction, position sizing and execution shaped a multi-asset trading year.",
    excerpt: "A year-to-date review of the decisions behind one account's multi-asset trading.",
    category: "Trading Process",
    author: "Aeora Research Team",
    publishedAt: "2026-12-24",
    modifiedAt: "2026-12-25",
    displayDate: "24 December 2026",
    readingTime: "7 min read",
    noteNumber: "14",
    seoTitle: "2026 Outright Trading Recap",
    socialImage: "/research/2026-trading-recap-cover.png",
    socialImageWidth: 1672,
    socialImageHeight: 941,
    tags: ["2026 prop trading recap", "Nasdaq trading", "gold trading", "risk management", "trading process"],
    draft: false
  },
  {
    slug: "high-grade-copper-march-2027-outlook",
    viewId: "research-013",
    title: "Copper Outlook: March 2027, Tariffs and China's Supply Squeeze",
    subtitle: "COMEX HGH27 | Regional Premiums and the Forward Curve",
    shortTitle: "Copper, Tariffs and China",
    description: "Aeora Research examines COMEX March 2027 copper futures, US tariff uncertainty, Shanghai premiums and the price levels traders are watching.",
    excerpt: "The March copper contract sits between a Shanghai supply squeeze, large US exchange stocks and an uncertain refined-copper tariff.",
    category: "Commodities & Macro",
    author: "Aeora Research Team",
    publishedAt: "2026-12-07",
    displayDate: "7 December 2026",
    readingTime: "7 min read",
    noteNumber: "13",
    seoTitle: "Copper Outlook: HGH27, US Tariffs and China",
    openGraphDescription: "An independent, source-dated look at COMEX March 2027 copper, regional stocks, Shanghai premiums and conditional price scenarios.",
    socialImage: "/research/copper-hgh27-warehouse-december-2026.png",
    socialImageWidth: 1672,
    socialImageHeight: 941,
    tags: ["copper outlook 2027", "COMEX copper futures", "HGH27", "copper tariff", "Shanghai copper", "copper contango"],
    draft: false
  },
  {
    slug: "gold-silver-brent-palm-oil-outlook-2027",
    viewId: "research-012",
    title: "Gold, Silver, Brent and Palm Oil: The 2027 Outlook",
    subtitle: "December 2026 to Q1 2027 | Four Markets, Four Setups",
    shortTitle: "Four Markets, Four Setups",
    description: "Aeora Research maps the evidence and conditional scenarios for gold, silver, Brent crude and Malaysian palm oil into 2027.",
    excerpt: "A four-market view of precious metals, Brent and FCPO: price zones, inventory signals and what could change the outlook.",
    category: "Cross-Asset Outlook",
    author: "Aeora Research Team",
    publishedAt: "2026-12-01",
    displayDate: "1 December 2026",
    readingTime: "9 min read",
    noteNumber: "12",
    seoTitle: "Gold, Silver, Brent and Palm Oil Outlook 2027 | Aeora",
    openGraphDescription: "Four commodity markets, four distinct setups: conditional scenarios for gold, silver, Brent and FCPO.",
    socialImage: "/research/four-commodity-outlook-december-2026.png",
    socialImageWidth: 1672,
    socialImageHeight: 941,
    tags: ["gold outlook 2027", "silver outlook 2027", "Brent outlook", "FCPO Malaysia", "commodity market outlook"],
    draft: false
  },
  {
    slug: "ai-bubble-or-market-reset-us-equity-selloff",
    viewId: "research-011",
    title: "AI Bubble or Market Reset? What the US Equity Selloff Really Means",
    subtitle: "US Equity Repricing, AI Capex and 2027 Expectations",
    shortTitle: "AI Bubble or Market Reset?",
    description:
      "Aeora Research examines the November 2026 US equity selloff, AI infrastructure spending, cash-flow pressure and the evidence needed to separate a reset from a deeper repricing.",
    excerpt:
      "A sharp technology selloff has reopened the AI-bubble debate. We separate verified market moves, disclosed capex and the cash-return evidence still required.",
    category: "Cross-Asset Outlook",
    author: "Aeora Research Team",
    publishedAt: "2026-11-22",
    displayDate: "22 November 2026",
    readingTime: "5 min read",
    noteNumber: "11",
    seoTitle: "AI Bubble or Market Reset? US Equity Selloff Explained",
    openGraphTitle: "AI Bubble or Market Reset? What the US Equity Selloff Really Means",
    openGraphDescription:
      "A source-dated assessment of the US equity selloff, AI capex, free cash flow and the conditions that would distinguish a reset from a deeper repricing.",
    socialImage: "/research/ai-market-reset-data-centre-cover-november-2026.png",
    socialImageWidth: 1672,
    socialImageHeight: 940,
    tags: [
      "AI bubble 2026",
      "US equity selloff",
      "AI capex",
      "technology stock valuation",
      "NVIDIA data center revenue",
      "Federal Reserve rates 2026",
      "Nasdaq correction",
      "AI investment cycle"
    ],
    draft: false
  },
  {
    slug: "silver-below-50-gold-silver-ratio-outlook",
    viewId: "research-010",
    title: "Silver Below $50: Relative Value or a Value Trap?",
    subtitle: "Gold-Silver Ratio and Silver Accumulation Outlook",
    shortTitle: "Silver Below $50",
    description:
      "Aeora Research examines silver's 2026 correction, the gold-silver ratio, structural supply-demand evidence and the conditional scenarios required for a recovery.",
    excerpt:
      "A high gold-silver ratio can open a relative-value question, but it cannot settle the answer. We map the evidence, the downside conditions and the arithmetic behind a $70 silver scenario.",
    category: "Precious Metals & Macro",
    author: "Aeora Research Team",
    publishedAt: "2026-11-16",
    displayDate: "16 November 2026",
    readingTime: "9 min read",
    noteNumber: "10",
    seoTitle: "Silver Below $50: Gold-Silver Ratio Outlook for 2026",
    openGraphTitle: "Silver Below $50: Relative Value or a Value Trap?",
    openGraphDescription:
      "A dated, evidence-led look at silver's correction, the gold-silver ratio, technical scenario zones and the conditions needed for a recovery.",
    socialImage: "/research/gold-silver-relative-value-photo-2026.png",
    socialImageWidth: 1672,
    socialImageHeight: 941,
    tags: [
      "gold silver ratio 2026",
      "silver price outlook 2026",
      "silver below $50",
      "silver technical analysis",
      "silver fundamental analysis",
      "XAGUSD outlook",
      "gold vs silver",
      "silver market supply deficit"
    ],
    draft: false
  },
  {
    slug: "crude-oil-crossroads-brent-curve-physical-markets",
    viewId: "research-009",
    title: "Crude Oil: Physical Markets and the Brent Curve",
    subtitle: "Barclays Commodities Research Intel Study",
    shortTitle: "Oil Visual Briefing",
    description:
      "A visual research briefing on Gulf flows, inventory buffers, physical oil signals and the Brent futures curve.",
    excerpt:
      "A shorter visual reading of the oil market: verified Gulf-flow numbers, delivery-system risks and the relative-value logic behind Brent calendar spreads.",
    category: "Commodities & Macro",
    author: "Aeora Research Team",
    publishedAt: "2026-11-03",
    displayDate: "3 November 2026",
    readingTime: "7 min visual brief",
    noteNumber: "09",
    seoTitle: "Crude Oil Visual Brief: Physical Markets and the Brent Curve",
    openGraphTitle: "Crude Oil: A Visual Briefing on Physical Markets and Brent",
    openGraphDescription:
      "Aeora Research visual briefing: Gulf flow snapshot, physical-market signals, Brent calendar-spread mechanics and scenario radar.",
    socialImage: "/research/crude-oil-crossroads-physical-markets-november-2026.png",
    socialImageWidth: 1672,
    socialImageHeight: 940,
    tags: [
      "crude oil visual brief",
      "Brent futures curve",
      "Brent calendar spread",
      "oil inventories",
      "physical oil market",
      "oil tanker freight",
      "oil market structure",
      "commodities research"
    ],
    draft: false
  },
  {
    slug: "why-tanker-freight-matters-for-oil-prices",
    viewId: "research-008",
    title: "Why Tanker Freight Has Become the Oil Market's Hidden Variable",
    displayTitle: "Why Tanker Freight Is Oil's Hidden Variable",
    shortTitle: "Tanker Freight and Oil",
    description:
      "Oil tanker freight is shaping delivered crude costs, refinery margins and fuel risk. Aeora Research separates verified evidence from the estimates behind the headlines.",
    excerpt:
      "The quoted oil price is only one part of the story. We examine the route, vessel, insurance and refinery costs embedded in the delivered barrel.",
    category: "Commodities & Macro",
    author: "Aeora Research Team",
    publishedAt: "2026-10-21",
    displayDate: "21 October 2026",
    readingTime: "7 min read",
    noteNumber: "08",
    seoTitle: "Oil Tanker Freight Rates: Why They Matter for Brent and Fuel Prices",
    openGraphTitle: "Why Tanker Freight Has Become Oil's Hidden Variable",
    openGraphDescription:
      "The oil market is not only pricing barrels. It is pricing security, tanker availability, insurance, routes and the cost of delivering crude.",
    socialImage: "/research/tanker-freight-oil-market-october-2026.png",
    socialImageWidth: 1672,
    socialImageHeight: 940,
    tags: [
      "oil tanker freight rates",
      "Brent freight costs",
      "Strait of Hormuz tanker risk",
      "delivered crude cost",
      "oil refinery margins",
      "ship-to-ship oil transfers",
      "oil market structure",
      "commodities research"
    ],
    draft: false
  },
  {
    slug: "why-oil-still-prices-risk-after-gulf-exports-recover",
    viewId: "research-007",
    title: "Why Oil Still Prices Risk After Gulf Exports Recover",
    shortTitle: "Why Oil Still Prices Risk",
    description:
      "Gulf crude export flows have largely recovered. Aeora Research explains why refinery outages, product tightness, shipping risk and inventories can still support a Brent risk premium.",
    excerpt:
      "A recovered crude barrel does not restore every fuel tank, freight route or insurance market. The oil story has shifted from volume loss to resilience risk.",
    category: "Commodities & Macro",
    author: "Aeora Research Team",
    publishedAt: "2026-10-01",
    displayDate: "1 October 2026",
    readingTime: "6 min read",
    noteNumber: "07",
    seoTitle: "Why Oil Prices Stay High After Gulf Exports Recover",
    openGraphTitle: "Why Oil Still Prices Risk After Gulf Exports Recover",
    openGraphDescription:
      "Recovered Gulf crude exports do not mean the oil system is fully normal. A clear look at refining, product supply, shipping and Brent's risk premium.",
    socialImage: "/research/gulf-exports-brent-risk-premium-september-2026.png",
    socialImageWidth: 1668,
    socialImageHeight: 938,
    tags: [
      "Brent risk premium",
      "Persian Gulf oil exports",
      "oil market structure",
      "refined product supply",
      "oil tanker freight",
      "Gulf oil exports",
      "Brent outlook 2026",
      "commodity market risk"
    ],
    draft: false
  },
  {
    slug: "why-gold-dropped-after-nfp-xauusd-liquidity-shock",
    viewId: "research-006",
    title:
      "Why Did Gold Drop After NFP? Inside XAUUSD's Seconds-Long Liquidity Shock",
    displayTitle: "Why Gold Dropped After NFP: XAUUSD Liquidity Shock",
    shortTitle: "Gold, NFP and Liquidity",
    description:
      "Gold plunged after the September NFP release. Learn how liquidity shocks, spread widening, slippage and Fed repricing can move XAUUSD within seconds.",
    excerpt:
      "The 4 September gold move was more than a payroll headline. We examine the link between a macro surprise, rate repricing and the execution risk retail CFD traders face during an XAUUSD liquidity shock.",
    category: "Market Microstructure",
    author: "Aeora Research Team",
    publishedAt: "2026-09-07",
    displayDate: "7 September 2026",
    readingTime: "5 min read",
    noteNumber: "06",
    seoTitle: "Why Did Gold Drop After NFP? XAUUSD Liquidity Explained",
    openGraphTitle: "Why Did Gold Drop After NFP? Inside XAUUSD's Liquidity Shock",
    openGraphDescription:
      "Why gold sold off after NFP: a clear look at rate repricing, liquidity air pockets, XAUUSD slippage and CFD execution risk.",
    socialImage: "/research/xauusd-gold-nfp-liquidity-shock-september-2026.webp",
    socialImageWidth: 1672,
    socialImageHeight: 941,
    tags: [
      "why did gold drop after NFP",
      "XAUUSD NFP",
      "gold NFP volatility",
      "gold CFD slippage",
      "gold spread widening",
      "NFP liquidity",
      "institutional NFP trading",
      "prop desk NFP"
    ],
    draft: false
  },
  {
    slug: "warsh-fed-rate-hike-q4-2026-market-outlook",
    viewId: "research-005",
    title: "Warsh Turns Hawkish: USD, Gold, Stocks & Bitcoin Into Q4 2026",
    shortTitle: "Warsh, Rates and Q4",
    description:
      "Aeora Research examines Kevin Warsh's August 2026 Jackson Hole speech, renewed rate-hike risk and the cross-asset outlook for the USD, gold, equities and Bitcoin into Q4.",
    excerpt:
      "The Fed debate has shifted from future easing toward renewed tightening risk. We map the implications for the dollar, gold, equities, Bitcoin and the September data calendar.",
    category: "Cross-Asset Outlook",
    author: "Aeora Research Team",
    publishedAt: "2026-09-01",
    displayDate: "1 September 2026",
    readingTime: "9 min read",
    noteNumber: "05",
    seoTitle: "Fed Outlook Q4 2026: USD, Gold, Stocks & Bitcoin",
    openGraphTitle: "Warsh Turns Hawkish: Q4 2026 Cross-Asset Outlook",
    openGraphDescription:
      "How Kevin Warsh's Jackson Hole speech reset the Fed debate and changed the Q4 setup for the USD, gold, equities and Bitcoin.",
    socialImage: "/research/warsh-fed-usd-policy-repricing-q4-2026-v2.png",
    socialImageWidth: 1668,
    socialImageHeight: 937,
    tags: [
      "Fed outlook Q4 2026",
      "Kevin Warsh rate hike",
      "USD outlook 2026",
      "Gold outlook Q4 2026",
      "Nasdaq outlook 2026",
      "S&P 500 outlook 2026",
      "Bitcoin outlook 2026",
      "Federal Reserve September 2026"
    ],
    draft: false
  },
  {
    slug: "wti-crude-oil-outlook-2026-geopolitical-90-day-scenario",
    viewId: "research-004",
    title:
      "WTI Crude Oil at a Decision Zone: Is Another Geopolitical Repricing Cycle Forming?",
    shortTitle: "WTI at a Decision Zone",
    description:
      "Aeora Research examines WTI crude oil's 2026 geopolitical repricing cycle, the $90.8-$96.5 technical test and the long-term macro implications.",
    excerpt:
      "WTI has reclaimed a pivotal $84-$85 area while geopolitical uncertainty returns. The next test is not a forecast, but a decision region with cross-asset consequences.",
    category: "Commodities & Macro",
    author: "Aeora Research Team",
    publishedAt: "2026-08-19",
    displayDate: "19 August 2026",
    readingTime: "12 min read",
    noteNumber: "04",
    seoTitle: "WTI Crude Oil Outlook 2026: Geopolitical Decision Zone",
    socialImage: "/research/wti-crude-oil-outlook-2026-daily.png",
    socialImageWidth: 1311,
    socialImageHeight: 830
  },
  {
    slug: "sawit-ecotherm-palm-oil-ai-data-centre-fcpo",
    viewId: "research-003",
    title: "Can Palm Oil Cool AI? What Sawit EcoTherm Could Mean for FCPO",
    shortTitle: "Palm Oil, AI and FCPO",
    description:
      "MPOB's Sawit EcoTherm could open a new palm-oil use case in AI data-centre cooling. Aeora Research examines what it really means for FCPO.",
    excerpt:
      "Sawit EcoTherm links palm-based cooling technology with AI infrastructure. The early opportunity is worth tracking, but it is not yet proof of material new demand for FCPO.",
    category: "Market Intelligence",
    author: "Aeora Research Team",
    publishedAt: "2026-08-13",
    displayDate: "13 August 2026",
    readingTime: "5 min read",
    noteNumber: "03",
    seoTitle: "Sawit EcoTherm: Can Palm Oil Cool AI Data Centres?",
    socialImage: "/research/sawit-ecotherm-ai-data-centre-fcpo.webp",
    socialImageWidth: 1600,
    socialImageHeight: 900
  },
  {
    slug: "why-markets-rally-despite-bad-news",
    viewId: "research-002",
    title: "Why Markets Rally Despite Bad News",
    shortTitle: "Why Markets Rally",
    description:
      "Markets can rise despite geopolitical risks, high rates and negative headlines. Aeora Research explains expectations, earnings and investor positioning.",
    excerpt:
      "Why do markets rise when the headlines remain negative? The answer often lies in expectations, earnings, liquidity and how investors were already positioned.",
    category: "Market Intelligence",
    author: "Aeora Research Team",
    publishedAt: "2026-08-06",
    displayDate: "6 August 2026",
    readingTime: "4 min read",
    noteNumber: "02"
  },
  {
    slug: "cme-single-stock-futures-explained",
    viewId: "research-001",
    title: "CME Single Stock Futures: A Beginner's Guide",
    shortTitle: "CME Single Stock Futures",
    description:
      "A clear introduction to CME Single Stock Futures, contract sizes, margin, expiry and the risks beginners should understand before trading.",
    excerpt:
      "A practical introduction to gaining futures exposure to one US-listed company, including Standard and Micro contract sizes, margin and the risks that matter.",
    category: "Market Structure",
    author: "Aeora Research Team",
    publishedAt: "2026-07-28",
    displayDate: "28 July 2026",
    readingTime: "5 min read",
    noteNumber: "01"
  },
  ...AUTHORITY_RESOURCES.map((resource, index) => ({
    slug: resource.slug,
    viewId: `field-guide-${resource.noteNumber.toLowerCase()}`,
    title: resource.title,
    shortTitle: resource.shortTitle,
    description: resource.description,
    excerpt: resource.excerpt,
    category: resource.category,
    author: "Aeora Research Team",
    publishedAt: SEO_AUTHORITY_PUBLISHED_AT,
    displayDate: "1 January 2026",
    readingTime: `${6 + (index % 3)} min read`,
    noteNumber: resource.noteNumber,
    seoTitle: resource.title,
    openGraphTitle: resource.title,
    openGraphDescription: resource.description,
    tags: resource.tags,
    socialImage: "/og-image.svg",
    socialImageWidth: 1200,
    socialImageHeight: 630,
    contentType: "guide" as const
  }))
];

export function getResearchArticle(slug: string) {
  return RESEARCH_ARTICLES.find((article) => article.slug === slug);
}

export function getPublishedResearchArticle(slug: string) {
  const article = getResearchArticle(slug);

  return article && !article.draft ? article : undefined;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  CmeSingleStockFuturesArticle,
  cmeSingleStockFuturesKeyPoints,
  cmeSingleStockFuturesSources
} from "@/content/research/CmeSingleStockFutures";
import {
  WhyMarketsRallyDespiteBadNewsArticle,
  whyMarketsRallyKeyPoints,
  whyMarketsRallySources
} from "@/content/research/WhyMarketsRallyDespiteBadNews";
import { MarketsRallyCover } from "@/components/MarketsRallyCover";
import { AuthorityResearchCover } from "@/components/AuthorityResearchCover";
import { GulfOilRiskPremiumCover } from "@/components/GulfOilRiskPremiumCover";
import { CrudeOilCrossroadsCover } from "@/components/CrudeOilCrossroadsCover";
import { GoldSilverRelativeValueCover } from "@/components/GoldSilverRelativeValueCover";
import { AiMarketResetCover } from "@/components/AiMarketResetCover";
import { MultiAssetOutlook, multiAssetPoints, multiAssetSources, MultiAssetCover } from "@/content/research/MultiAssetOutlook";
import { CopperOutlook, copperPoints, copperSources, CopperCover } from "@/content/research/CopperOutlook";
import { TradingRecap2026, tradingRecapPoints, tradingRecapSources, TradingRecapCover } from "@/content/research/TradingRecap2026";
import { NfpGoldLiquidityShockCover } from "@/components/NfpGoldLiquidityShockCover";
import { TankerFreightCover } from "@/components/TankerFreightCover";
import {
  GulfOilRiskPremiumArticle,
  gulfOilRiskPremiumKeyPoints,
  gulfOilRiskPremiumSources
} from "@/content/research/GulfOilRiskPremium";
import {
  NfpGoldLiquidityShockArticle,
  nfpGoldLiquidityShockKeyPoints,
  nfpGoldLiquidityShockSources
} from "@/content/research/NfpGoldLiquidityShock";
import {
  TankerFreightOilMarketArticle,
  tankerFreightOilMarketKeyPoints,
  tankerFreightOilMarketSources
} from "@/content/research/TankerFreightOilMarket";
import {
  CrudeOilCrossroadsVisualV2Article,
  crudeOilCrossroadsVisualV2KeyPoints,
  crudeOilCrossroadsVisualV2Sources
} from "@/content/research/CrudeOilCrossroadsVisualV2";
import {
  GoldSilverRelativeValueArticle,
  goldSilverRelativeValueKeyPoints,
  goldSilverRelativeValueSources
} from "@/content/research/GoldSilverRelativeValue";
import {
  AiMarketResetArticle,
  aiMarketResetKeyPoints,
  aiMarketResetSources
} from "@/content/research/AiMarketReset";
import { ResearchArticleLayout } from "@/components/ResearchArticleLayout";
import { MalaysiaTradingAuthorityArticle } from "@/content/research/MalaysiaTradingAuthority";
import { SawitEcoThermCover } from "@/components/SawitEcoThermCover";
import {
  SawitEcoThermArticle,
  sawitEcoThermKeyPoints,
  sawitEcoThermSources
} from "@/content/research/SawitEcoTherm";
import {
  WtiCrudeOilArticle,
  WtiCrudeOilCover,
  wtiCrudeOilKeyPoints,
  wtiCrudeOilSources
} from "@/content/research/WtiCrudeOilOutlook";
import {
  WarshFedQ42026OutlookArticle,
  warshFedQ42026KeyPoints,
  warshFedQ42026Sources
} from "@/content/research/WarshFedQ42026Outlook";
import { WarshFedQ42026Cover } from "@/components/WarshFedQ42026Cover";
import {
  getResearchArticle,
  RESEARCH_ARTICLES
} from "@/lib/research";
import { getAuthorityResource } from "@/lib/seo-authority";
import { SITE_URL } from "@/lib/site";

type ResearchArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return RESEARCH_ARTICLES.filter((article) => !article.draft).map((article) => ({
    slug: article.slug
  }));
}

export async function generateMetadata({
  params
}: ResearchArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getResearchArticle(slug);

  if (!article || article.draft) {
    return {};
  }

  const socialImage =
    article.socialImage ?? "/research/cme-single-stock-futures-cover.png";
  const metadataTitle = article.seoTitle ?? article.title;
  const openGraphTitle = article.openGraphTitle ?? metadataTitle;
  const openGraphDescription = article.openGraphDescription ?? article.description;

  return {
    title: `${metadataTitle} | Aeora Research`,
    description: article.description,
    keywords: article.tags ? [...article.tags] : undefined,
    alternates: {
      canonical: `/research/${article.slug}`
    },
    openGraph: {
      title: openGraphTitle,
      description: openGraphDescription,
      type: "article",
      url: `${SITE_URL}/research/${article.slug}`,
      siteName: "Aeora Research",
      publishedTime: article.publishedAt,
      modifiedTime: article.modifiedAt ?? article.publishedAt,
      authors: [article.author],
      section: article.category,
      images: [
        {
          url: socialImage,
          width: article.socialImageWidth ?? 1200,
          height: article.socialImageHeight ?? 630,
          alt: article.title
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: openGraphTitle,
      description: openGraphDescription,
      images: [socialImage]
    },
    robots: article.draft
      ? {
          index: false,
          follow: false,
          noarchive: true
        }
      : undefined
  };
}

export default async function ResearchArticlePage({
  params
}: ResearchArticlePageProps) {
  const { slug } = await params;
  const article = getResearchArticle(slug);

  if (!article || article.draft) {
    notFound();
  }

  const authorityResource = getAuthorityResource(article.slug);
  const isMarketsRallyArticle = article.slug === "why-markets-rally-despite-bad-news";
  const isTankerFreightOilMarketArticle =
    article.slug === "why-tanker-freight-matters-for-oil-prices";
  const isCrudeOilVisualBriefingArticle =
    article.slug === "crude-oil-crossroads-brent-curve-physical-markets";
  const isGoldSilverRelativeValueArticle =
    article.slug === "silver-below-50-gold-silver-ratio-outlook";
  const isAiMarketResetArticle =
    article.slug === "ai-bubble-or-market-reset-us-equity-selloff";
  const isMultiAssetOutlook = article.slug === "gold-silver-brent-palm-oil-outlook-2027";
  const isCopperOutlook = article.slug === "high-grade-copper-march-2027-outlook";
  const isTradingRecap = article.slug === "aeora-2026-prop-desk-trading-recap";
  const isGulfOilRiskPremiumArticle =
    article.slug === "why-oil-still-prices-risk-after-gulf-exports-recover";
  const isSawitEcoThermArticle =
    article.slug === "sawit-ecotherm-palm-oil-ai-data-centre-fcpo";
  const isWtiCrudeOilArticle =
    article.slug === "wti-crude-oil-outlook-2026-geopolitical-90-day-scenario";
  const isWarshFedArticle =
    article.slug === "warsh-fed-rate-hike-q4-2026-market-outlook";
  const isNfpGoldLiquidityShockArticle =
    article.slug === "why-gold-dropped-after-nfp-xauusd-liquidity-shock";
  const keyPoints = authorityResource
    ? authorityResource.keyPoints
    : isTradingRecap
    ? tradingRecapPoints
    : isCopperOutlook
    ? copperPoints
    : isMultiAssetOutlook
    ? multiAssetPoints
    : isAiMarketResetArticle
    ? aiMarketResetKeyPoints
    : isGoldSilverRelativeValueArticle
    ? goldSilverRelativeValueKeyPoints
    : isCrudeOilVisualBriefingArticle
    ? crudeOilCrossroadsVisualV2KeyPoints
    : isTankerFreightOilMarketArticle
    ? tankerFreightOilMarketKeyPoints
    : isGulfOilRiskPremiumArticle
    ? gulfOilRiskPremiumKeyPoints
    : isNfpGoldLiquidityShockArticle
    ? nfpGoldLiquidityShockKeyPoints
    : isWarshFedArticle
    ? warshFedQ42026KeyPoints
    : isWtiCrudeOilArticle
    ? wtiCrudeOilKeyPoints
    : isSawitEcoThermArticle
    ? sawitEcoThermKeyPoints
    : isMarketsRallyArticle
      ? whyMarketsRallyKeyPoints
      : cmeSingleStockFuturesKeyPoints;
  const sources = authorityResource
    ? authorityResource.sources
    : isTradingRecap
    ? tradingRecapSources
    : isCopperOutlook
    ? copperSources
    : isMultiAssetOutlook
    ? multiAssetSources
    : isAiMarketResetArticle
    ? aiMarketResetSources
    : isGoldSilverRelativeValueArticle
    ? goldSilverRelativeValueSources
    : isCrudeOilVisualBriefingArticle
    ? crudeOilCrossroadsVisualV2Sources
    : isTankerFreightOilMarketArticle
    ? tankerFreightOilMarketSources
    : isGulfOilRiskPremiumArticle
    ? gulfOilRiskPremiumSources
    : isNfpGoldLiquidityShockArticle
    ? nfpGoldLiquidityShockSources
    : isWarshFedArticle
    ? warshFedQ42026Sources
    : isWtiCrudeOilArticle
    ? wtiCrudeOilSources
    : isSawitEcoThermArticle
    ? sawitEcoThermSources
    : isMarketsRallyArticle
      ? whyMarketsRallySources
      : cmeSingleStockFuturesSources;
  const content = authorityResource ? (
    <MalaysiaTradingAuthorityArticle resource={authorityResource} />
  ) : isTradingRecap ? (
    <TradingRecap2026 />
  ) : isCopperOutlook ? (
    <CopperOutlook />
  ) : isMultiAssetOutlook ? (
    <MultiAssetOutlook />
  ) : isAiMarketResetArticle ? (
    <AiMarketResetArticle />
  ) : isGoldSilverRelativeValueArticle ? (
    <GoldSilverRelativeValueArticle />
  ) : isCrudeOilVisualBriefingArticle ? (
    <CrudeOilCrossroadsVisualV2Article />
  ) : isTankerFreightOilMarketArticle ? (
    <TankerFreightOilMarketArticle />
  ) : isGulfOilRiskPremiumArticle ? (
    <GulfOilRiskPremiumArticle />
  ) : isNfpGoldLiquidityShockArticle ? (
    <NfpGoldLiquidityShockArticle />
  ) : isWarshFedArticle ? (
    <WarshFedQ42026OutlookArticle />
  ) : isWtiCrudeOilArticle ? (
    <WtiCrudeOilArticle />
  ) : isSawitEcoThermArticle ? (
    <SawitEcoThermArticle />
  ) : isMarketsRallyArticle ? (
    <WhyMarketsRallyDespiteBadNewsArticle />
  ) : (
    <CmeSingleStockFuturesArticle />
  );
  const cover = authorityResource ? (
    <AuthorityResearchCover
      articleNumber={article.noteNumber}
      category={article.category}
      title={article.shortTitle}
    />
  ) : isTradingRecap ? (
    <TradingRecapCover />
  ) : isCopperOutlook ? (
    <CopperCover />
  ) : isMultiAssetOutlook ? (
    <MultiAssetCover />
  ) : isAiMarketResetArticle ? (
    <AiMarketResetCover />
  ) : isGoldSilverRelativeValueArticle ? (
    <GoldSilverRelativeValueCover />
  ) : isCrudeOilVisualBriefingArticle ? (
    <CrudeOilCrossroadsCover visualBrief />
  ) : isTankerFreightOilMarketArticle ? (
    <TankerFreightCover />
  ) : isGulfOilRiskPremiumArticle ? (
    <GulfOilRiskPremiumCover />
  ) : isNfpGoldLiquidityShockArticle ? (
    <NfpGoldLiquidityShockCover />
  ) : isWarshFedArticle ? (
    <WarshFedQ42026Cover />
  ) : isWtiCrudeOilArticle ? (
    <WtiCrudeOilCover />
  ) : isSawitEcoThermArticle ? (
    <SawitEcoThermCover />
  ) : isMarketsRallyArticle ? (
    <MarketsRallyCover />
  ) : undefined;
  const headline = authorityResource ? undefined : isWtiCrudeOilArticle ? (
    <span className="wti-article-headline">
      <mark>WTI Crude Oil</mark> at a Decision Zone: Is Another Geopolitical
      Repricing Cycle Forming?
    </span>
  ) : isSawitEcoThermArticle ? (
    <>
      <span className="research-article__headline-primary">
        Can Palm Oil Cool AI?
      </span>
      <span className="research-article__headline-secondary">
        What <mark>Sawit EcoTherm</mark> Could Mean for FCPO
      </span>
    </>
  ) : undefined;
  const socialImage =
    article.socialImage ?? "/research/cme-single-stock-futures-cover.png";

  const articleUrl = `${SITE_URL}/research/${article.slug}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.description,
      datePublished: article.publishedAt,
      dateModified: article.modifiedAt ?? article.publishedAt,
      mainEntityOfPage: articleUrl,
      articleSection: article.category,
      image: `${SITE_URL}${socialImage}`,
      author: {
        "@type": "Organization",
        name: article.author,
        url: SITE_URL
      },
      publisher: {
        "@type": "Organization",
        name: "Aeora Research",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/brand/aeora-logo-dark.png`
        }
      },
      citation: sources.map((source) => source.href)
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Research",
          item: `${SITE_URL}/research`
        },
        {
          "@type": "ListItem",
          position: 3,
          name: article.title,
          item: articleUrl
        }
      ]
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c")
        }}
      />
      <ResearchArticleLayout
        article={article}
        keyPoints={keyPoints}
        sources={sources}
        cover={cover}
        headline={headline}
      >
        {content}
      </ResearchArticleLayout>
    </>
  );
}

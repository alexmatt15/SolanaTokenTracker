import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import TokenHeader from "@/components/TokenHeader";
import MarketMetrics from "@/components/MarketMetrics";
import TokenInfo from "@/components/TokenInfo";
import TradingInfo from "@/components/TradingInfo";
import SocialLinks from "@/components/SocialLinks";
import RefreshButton from "@/components/RefreshButton";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const handleRefresh = () => {
    console.log('Refreshing data...');
    setLastUpdated(new Date());
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold">Token Tracker</h1>
            <Badge variant="secondary" className="hidden sm:inline-flex">
              Solana
            </Badge>
          </div>
          <div className="flex items-center gap-4">
            <RefreshButton onRefresh={handleRefresh} lastUpdated={lastUpdated} />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container max-w-7xl mx-auto px-4 md:px-6 py-8 space-y-8">
        <TokenHeader
          name="x402,402,402x"
          symbol="X402"
          contractAddress="7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU"
          verified={false}
        />

        <SocialLinks
          website="https://example.com"
          twitter="https://twitter.com/example"
          telegram="https://t.me/example"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <MarketMetrics
            marketCap="$1,234,567"
            fdv="$2,345,678"
            volume24h="$987,654"
            liquidity="$456,789"
            volumeChange={12.5}
          />

          <TokenInfo
            createdAt="Nov 4, 2025"
            creator="9xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU"
            totalSupply="1,000,000,000"
            holders="1,234"
          />

          <TradingInfo
            priceUsd="$0.001234"
            priceSol="0.0000056 SOL"
            priceChange24h={8.42}
            high24h="$0.001345"
            low24h="$0.001123"
          />
        </div>

        <div className="text-center text-sm text-muted-foreground space-y-2 pt-8 pb-4">
          <p>Data aggregated from DexScreener, Jupiter, and Pump.fun APIs</p>
          <p className="text-xs">This is a prototype with mock data</p>
        </div>
      </main>
    </div>
  );
}

import { Card } from "@/components/ui/card";
import MetricCard from "./MetricCard";

interface MarketMetricsProps {
  marketCap: string;
  fdv: string;
  volume24h: string;
  liquidity: string;
  volumeChange?: number;
}

export default function MarketMetrics({ 
  marketCap, 
  fdv, 
  volume24h, 
  liquidity,
  volumeChange 
}: MarketMetricsProps) {
  return (
    <Card className="p-6">
      <h2 className="text-2xl font-semibold mb-6">Market Metrics</h2>
      <div className="space-y-6">
        <MetricCard 
          label="Market Cap" 
          value={marketCap}
        />
        <MetricCard 
          label="Fully Diluted Valuation" 
          value={fdv}
        />
        <MetricCard 
          label="24h Volume" 
          value={volume24h}
          change={volumeChange}
        />
        <MetricCard 
          label="Liquidity" 
          value={liquidity}
        />
      </div>
    </Card>
  );
}

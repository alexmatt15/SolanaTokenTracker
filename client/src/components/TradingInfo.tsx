import { Card } from "@/components/ui/card";
import MetricCard from "./MetricCard";

interface TradingInfoProps {
  priceUsd: string;
  priceSol: string;
  priceChange24h: number;
  high24h: string;
  low24h: string;
}

export default function TradingInfo({ 
  priceUsd, 
  priceSol, 
  priceChange24h,
  high24h,
  low24h 
}: TradingInfoProps) {
  return (
    <Card className="p-6">
      <h2 className="text-2xl font-semibold mb-6">Trading Info</h2>
      <div className="space-y-6">
        <MetricCard 
          label="Price (USD)" 
          value={priceUsd}
          change={priceChange24h}
        />
        <MetricCard 
          label="Price (SOL)" 
          value={priceSol}
        />
        <MetricCard 
          label="24h High" 
          value={high24h}
        />
        <MetricCard 
          label="24h Low" 
          value={low24h}
        />
      </div>
    </Card>
  );
}

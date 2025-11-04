import MarketMetrics from '../MarketMetrics';

export default function MarketMetricsExample() {
  return (
    <div className="p-4">
      <MarketMetrics 
        marketCap="$1,234,567"
        fdv="$2,345,678"
        volume24h="$987,654"
        liquidity="$456,789"
        volumeChange={12.5}
      />
    </div>
  );
}

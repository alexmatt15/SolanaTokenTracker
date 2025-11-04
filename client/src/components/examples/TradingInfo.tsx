import TradingInfo from '../TradingInfo';

export default function TradingInfoExample() {
  return (
    <div className="p-4">
      <TradingInfo 
        priceUsd="$0.001234"
        priceSol="0.0000056 SOL"
        priceChange24h={8.42}
        high24h="$0.001345"
        low24h="$0.001123"
      />
    </div>
  );
}

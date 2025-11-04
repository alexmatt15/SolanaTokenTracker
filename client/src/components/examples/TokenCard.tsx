import TokenCard from '../TokenCard';

export default function TokenCardExample() {
  return (
    <div className="p-4 max-w-4xl">
      <TokenCard
        name="x402,402,402x"
        symbol="X402"
        contractAddress="7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU"
        priceUsd="$0.001234"
        marketCap="$1,234,567"
        volume24h="$987,654"
        priceChange24h={8.42}
        website="https://example.com"
        twitter="https://twitter.com/example"
        telegram="https://t.me/example"
      />
    </div>
  );
}

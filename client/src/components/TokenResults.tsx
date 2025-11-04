import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import TokenCard from "./TokenCard";

interface TokenResultsProps {
  searchQuery: string;
  onBack: () => void;
}

export default function TokenResults({ searchQuery, onBack }: TokenResultsProps) {
  const mockTokens = [
    {
      id: "1",
      name: "x402,402,402x",
      symbol: "X402",
      contractAddress: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
      priceUsd: "$0.001234",
      marketCap: "$1,234,567",
      volume24h: "$987,654",
      priceChange24h: 8.42,
      website: "https://example.com",
      twitter: "https://twitter.com/example",
    },
    {
      id: "2",
      name: "402 Coin",
      symbol: "402",
      contractAddress: "8yKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
      priceUsd: "$0.000567",
      marketCap: "$567,890",
      volume24h: "$123,456",
      priceChange24h: -3.21,
      telegram: "https://t.me/example",
    },
  ];

  return (
    <main className="container max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={onBack}
          data-testid="button-back"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Search Results</h1>
          <p className="text-muted-foreground">
            Found {mockTokens.length} tokens matching "{searchQuery}"
          </p>
        </div>
      </div>

      <div className="grid gap-6">
        {mockTokens.map((token) => (
          <TokenCard key={token.id} {...token} />
        ))}
      </div>
    </main>
  );
}

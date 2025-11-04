import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import TokenCard from "./TokenCard";

interface TokenResultsProps {
  searchQuery: string;
  onBack: () => void;
}

interface TokenData {
  address: string;
  name: string;
  symbol: string;
  priceUsd: string;
  marketCap: string;
  volume24h: string;
  priceChange24h: number;
  website?: string;
  twitter?: string;
  telegram?: string;
  discord?: string;
}

export default function TokenResults({ searchQuery, onBack }: TokenResultsProps) {
  const { data, isLoading, error } = useQuery<{ tokens: TokenData[] }>({
    queryKey: ['/api/tokens/search', searchQuery],
    queryFn: async () => {
      const response = await fetch(`/api/tokens/search?query=${encodeURIComponent(searchQuery)}`);
      if (!response.ok) {
        throw new Error('Failed to fetch tokens');
      }
      return response.json();
    },
    enabled: !!searchQuery,
  });

  const tokens = data?.tokens || [];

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
            {isLoading ? 'Searching...' : `Found ${tokens.length} tokens matching "${searchQuery}"`}
          </p>
        </div>
      </div>

      {isLoading && (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}

      {error && (
        <Card className="p-8 text-center">
          <p className="text-destructive mb-2">Failed to search for tokens</p>
          <p className="text-sm text-muted-foreground">Please try again later</p>
        </Card>
      )}

      {!isLoading && !error && tokens.length === 0 && (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">No tokens found matching "{searchQuery}"</p>
          <p className="text-sm text-muted-foreground mt-2">
            Try searching for "402" or a specific token symbol
          </p>
        </Card>
      )}

      {!isLoading && !error && tokens.length > 0 && (
        <div className="grid gap-6">
          {tokens.map((token) => (
            <TokenCard key={token.address} {...token} />
          ))}
        </div>
      )}
    </main>
  );
}

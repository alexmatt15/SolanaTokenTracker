import { useState } from "react";
import { Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import TokenResults from "@/components/TokenResults";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const { toast } = useToast();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setHasSearched(true);
      console.log('Searching for:', searchQuery);
    } else {
      toast({
        title: "Please enter a search query",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-card">
      <header className="container max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
            402
          </div>
          <span className="text-lg font-semibold">Token Explorer</span>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </header>

      {!hasSearched ? (
        <main className="container max-w-4xl mx-auto px-4 py-12 md:py-24">
          <div className="text-center space-y-8">
            <Badge 
              variant="secondary" 
              className="text-sm px-4 py-2 bg-muted/50 backdrop-blur-sm border-border"
            >
              ✨ Powered by Solana
            </Badge>

            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                Discover 402 Tokens
              </h1>
              <h2 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 bg-clip-text text-transparent">
                On Solana
              </h2>
            </div>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Explore all SPL tokens containing "402" or "x402" in their name or symbol. Track prices, view social links, and analyze on Dexscreener.
            </p>

            <form onSubmit={handleSearch} className="max-w-2xl mx-auto pt-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search by name, symbol, or mint address"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-14 text-base bg-card/50 backdrop-blur-sm border-border"
                  data-testid="input-search"
                />
              </div>
              <Button 
                type="submit" 
                className="mt-4 w-full h-12 text-base"
                data-testid="button-search"
              >
                Search Tokens
              </Button>
            </form>
          </div>
        </main>
      ) : (
        <TokenResults searchQuery={searchQuery} onBack={() => setHasSearched(false)} />
      )}

      <footer className="container max-w-7xl mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
        <p>Data aggregated from DexScreener, Jupiter, and Pump.fun APIs</p>
      </footer>
    </div>
  );
}

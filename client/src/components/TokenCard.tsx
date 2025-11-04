import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Globe, Send } from "lucide-react";
import { SiX } from "react-icons/si";
import CopyButton from "./CopyButton";

interface TokenCardProps {
  name: string;
  symbol: string;
  address: string;
  priceUsd: string;
  marketCap: string;
  volume24h: string;
  priceChange24h: number;
  website?: string;
  twitter?: string;
  telegram?: string;
  discord?: string;
}

export default function TokenCard({
  name,
  symbol,
  address,
  priceUsd,
  marketCap,
  volume24h,
  priceChange24h,
  website,
  twitter,
  telegram,
  discord,
}: TokenCardProps) {
  const contractAddress = address;
  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <Card className="p-6 hover-elevate">
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-2xl font-bold" data-testid="text-token-name">
                {name}
              </h2>
              <Badge variant="secondary">{symbol}</Badge>
            </div>
            
            <div className="flex items-center gap-2 text-sm">
              <span className="font-mono text-muted-foreground" data-testid="text-contract-address">
                {truncateAddress(contractAddress)}
              </span>
              <CopyButton text={contractAddress} label="Contract address" />
              <Button
                size="icon"
                variant="ghost"
                asChild
                className="h-7 w-7"
              >
                <a
                  href={`https://solscan.io/token/${contractAddress}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </Button>
            </div>
          </div>

          <div className="flex gap-2">
            {website && (
              <Button size="icon" variant="outline" asChild className="h-9 w-9">
                <a href={website} target="_blank" rel="noopener noreferrer">
                  <Globe className="h-4 w-4" />
                </a>
              </Button>
            )}
            {twitter && (
              <Button size="icon" variant="outline" asChild className="h-9 w-9">
                <a href={twitter} target="_blank" rel="noopener noreferrer">
                  <SiX className="h-4 w-4" />
                </a>
              </Button>
            )}
            {telegram && (
              <Button size="icon" variant="outline" asChild className="h-9 w-9">
                <a href={telegram} target="_blank" rel="noopener noreferrer">
                  <Send className="h-4 w-4" />
                </a>
              </Button>
            )}
            {discord && (
              <Button size="icon" variant="outline" asChild className="h-9 w-9">
                <a href={discord} target="_blank" rel="noopener noreferrer">
                  <Send className="h-4 w-4" />
                </a>
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border">
          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
              Price
            </div>
            <div className="text-lg font-semibold">{priceUsd}</div>
          </div>

          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
              24h Change
            </div>
            <div
              className={`text-lg font-semibold ${
                priceChange24h >= 0
                  ? "text-green-500 dark:text-green-400"
                  : "text-red-500 dark:text-red-400"
              }`}
            >
              {priceChange24h >= 0 ? "+" : ""}
              {priceChange24h.toFixed(2)}%
            </div>
          </div>

          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
              Market Cap
            </div>
            <div className="text-lg font-semibold">{marketCap}</div>
          </div>

          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
              24h Volume
            </div>
            <div className="text-lg font-semibold">{volume24h}</div>
          </div>
        </div>
      </div>
    </Card>
  );
}

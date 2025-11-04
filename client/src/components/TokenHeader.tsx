import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CopyButton from "./CopyButton";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TokenHeaderProps {
  name: string;
  symbol: string;
  contractAddress: string;
  logoUrl?: string;
  verified?: boolean;
}

export default function TokenHeader({ 
  name, 
  symbol, 
  contractAddress, 
  logoUrl,
  verified = false 
}: TokenHeaderProps) {
  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <Card className="p-6">
      <div className="flex flex-col items-center text-center space-y-4">
        {logoUrl && (
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-muted flex items-center justify-center">
            <img src={logoUrl} alt={name} className="w-full h-full rounded-full" />
          </div>
        )}
        
        <div className="space-y-2">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <h1 className="text-4xl md:text-5xl font-bold" data-testid="text-token-name">
              {name}
            </h1>
            {verified && (
              <Badge variant="default" className="text-xs">
                Verified
              </Badge>
            )}
          </div>
          <div className="text-2xl text-muted-foreground font-medium" data-testid="text-token-symbol">
            {symbol}
          </div>
        </div>

        <div className="flex items-center gap-2 bg-muted px-4 py-2 rounded-md w-full max-w-2xl">
          <span className="text-xs md:text-sm font-mono flex-1 truncate" data-testid="text-contract-address">
            <span className="hidden md:inline">{contractAddress}</span>
            <span className="md:hidden">{truncateAddress(contractAddress)}</span>
          </span>
          <CopyButton text={contractAddress} label="Contract address" />
          <Button
            size="icon"
            variant="ghost"
            asChild
            className="h-8 w-8"
            data-testid="button-explorer"
          >
            <a 
              href={`https://solscan.io/token/${contractAddress}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </Card>
  );
}

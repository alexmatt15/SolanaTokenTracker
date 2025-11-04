import { Card } from "@/components/ui/card";
import MetricCard from "./MetricCard";
import CopyButton from "./CopyButton";

interface TokenInfoProps {
  createdAt: string;
  creator: string;
  totalSupply: string;
  holders: string;
}

export default function TokenInfo({ 
  createdAt, 
  creator, 
  totalSupply, 
  holders 
}: TokenInfoProps) {
  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-semibold mb-6">Token Info</h2>
      <div className="space-y-6">
        <MetricCard 
          label="Created" 
          value={createdAt}
        />
        <div className="space-y-2">
          <div className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
            Creator
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm" data-testid="text-creator-address">
              {truncateAddress(creator)}
            </span>
            <CopyButton text={creator} label="Creator address" />
          </div>
        </div>
        <MetricCard 
          label="Total Supply" 
          value={totalSupply}
        />
        <MetricCard 
          label="Holders" 
          value={holders}
        />
      </div>
    </Card>
  );
}

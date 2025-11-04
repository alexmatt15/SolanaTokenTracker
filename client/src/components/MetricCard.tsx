import { Card } from "@/components/ui/card";
import { ReactNode } from "react";

interface MetricCardProps {
  label: string;
  value: string | ReactNode;
  subValue?: string;
  change?: number;
  className?: string;
}

export default function MetricCard({ label, value, subValue, change, className = "" }: MetricCardProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      <div className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
      <div className="text-3xl font-bold">
        {value}
      </div>
      {subValue && (
        <div className="text-sm text-muted-foreground">
          {subValue}
        </div>
      )}
      {change !== undefined && (
        <div className={`text-sm font-medium flex items-center gap-1 ${
          change >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
        }`}>
          {change >= 0 ? '↑' : '↓'} {Math.abs(change).toFixed(2)}%
        </div>
      )}
    </div>
  );
}

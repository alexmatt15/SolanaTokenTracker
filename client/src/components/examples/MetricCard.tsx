import MetricCard from '../MetricCard';

export default function MetricCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
      <MetricCard 
        label="Market Cap" 
        value="$1,234,567" 
        change={12.5}
      />
      <MetricCard 
        label="24h Volume" 
        value="$987,654" 
        change={-3.2}
      />
    </div>
  );
}

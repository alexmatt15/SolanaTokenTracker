import RefreshButton from '../RefreshButton';

export default function RefreshButtonExample() {
  return (
    <div className="p-4">
      <RefreshButton 
        onRefresh={() => console.log('Refreshing...')}
        lastUpdated={new Date()}
      />
    </div>
  );
}

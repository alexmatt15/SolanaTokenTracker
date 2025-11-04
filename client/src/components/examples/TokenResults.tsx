import TokenResults from '../TokenResults';

export default function TokenResultsExample() {
  return (
    <TokenResults 
      searchQuery="402"
      onBack={() => console.log('Back clicked')}
    />
  );
}

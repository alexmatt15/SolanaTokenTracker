import TokenInfo from '../TokenInfo';

export default function TokenInfoExample() {
  return (
    <div className="p-4">
      <TokenInfo 
        createdAt="Nov 4, 2025"
        creator="9xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU"
        totalSupply="1,000,000,000"
        holders="1,234"
      />
    </div>
  );
}

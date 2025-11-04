import CopyButton from '../CopyButton';

export default function CopyButtonExample() {
  return (
    <div className="flex items-center gap-2 p-4">
      <span className="font-mono text-sm">7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU</span>
      <CopyButton text="7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU" label="Contract address" />
    </div>
  );
}

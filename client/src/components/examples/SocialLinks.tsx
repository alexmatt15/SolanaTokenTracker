import SocialLinks from '../SocialLinks';

export default function SocialLinksExample() {
  return (
    <div className="p-4">
      <SocialLinks 
        website="https://example.com"
        twitter="https://twitter.com/example"
        telegram="https://t.me/example"
        discord="https://discord.gg/example"
      />
    </div>
  );
}

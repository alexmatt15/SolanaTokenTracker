import { Button } from "@/components/ui/button";
import { Globe, Send } from "lucide-react";
import { SiX, SiDiscord } from "react-icons/si";

interface SocialLinksProps {
  website?: string;
  twitter?: string;
  telegram?: string;
  discord?: string;
}

export default function SocialLinks({ website, twitter, telegram, discord }: SocialLinksProps) {
  const links = [
    { url: website, icon: Globe, label: "Website", testId: "link-website" },
    { url: twitter, icon: SiX, label: "Twitter", testId: "link-twitter" },
    { url: telegram, icon: Send, label: "Telegram", testId: "link-telegram" },
    { url: discord, icon: SiDiscord, label: "Discord", testId: "link-discord" },
  ].filter(link => link.url);

  if (links.length === 0) {
    return null;
  }

  return (
    <div className="flex items-center justify-center gap-4 flex-wrap">
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <Button
            key={link.label}
            size="icon"
            variant="outline"
            asChild
            className="h-10 w-10 rounded-full"
            data-testid={link.testId}
          >
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
            >
              <Icon className="h-5 w-5" />
            </a>
          </Button>
        );
      })}
    </div>
  );
}

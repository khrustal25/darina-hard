import type { ReactNode } from "react";
import { Phone } from "lucide-react";
import { contacts } from "@/data/contacts";
import { cn } from "@/lib/cn";

type SocialItem = {
  id: string;
  label: string;
  href: string;
  icon: ReactNode;
};

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M21 5 2.5 12.5l5.2 1.9L18 8.5 9.2 15.8l.3 4.7L12.8 17l4.7 3.4L21 5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function VkIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3.5 7.5h2.2c.2 3.2 1.5 5.1 3.3 5.1.7 0 1.2-.4 2.1-1.5.9-1.2 1.6-3.6 1.6-3.6h2.2s-.5 2.1-1.2 3.5c-.7 1.3-1.5 2.1-1.5 2.1s1.7 1.8 3.8 3.4H13c-.7-1-1.7-2.1-2.6-2.1-.7 0-1 .4-2.1 1.8C7.4 17.5 7 18.5 7 18.5H4.8s1.3-2.3 2.8-4.3c.8-1.1.8-1.6.1-2.5C6.7 10.2 5.6 7.5 3.5 7.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SocialLinks({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const items: SocialItem[] = [
    contacts.vkUrl
      ? { id: "vk", label: "ВКонтакте", href: contacts.vkUrl, icon: <VkIcon className="size-5" /> }
      : null,
    contacts.instagramUrl
      ? {
          id: "instagram",
          label: "Instagram",
          href: contacts.instagramUrl,
          icon: <InstagramIcon className="size-5" />,
        }
      : null,
    contacts.telegramUrl
      ? {
          id: "telegram",
          label: "Telegram",
          href: contacts.telegramUrl,
          icon: <TelegramIcon className="size-5" />,
        }
      : null,
  ].filter(Boolean) as SocialItem[];

  const phone = contacts.phone.trim();
  const phoneHref = contacts.phoneHref.trim() || (phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : "");

  if (items.length === 0 && !phone) return null;

  return (
    <div className={cn("space-y-5", className)}>
      {phone && phoneHref ? (
        <a
          href={phoneHref}
          className={cn(
            "inline-flex min-h-11 items-center gap-3 text-[15px] transition-colors",
            tone === "dark" ? "text-ivory/85 hover:text-ivory" : "text-graphite hover:text-oak",
          )}
        >
          <Phone aria-hidden="true" className="size-5" strokeWidth={1.4} />
          <span>{phone}</span>
        </a>
      ) : null}
      {items.length > 0 ? (
        <ul className="flex flex-wrap gap-3" aria-label="Социальные сети">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  "inline-flex size-11 items-center justify-center border transition-colors",
                  tone === "dark"
                    ? "border-ivory/25 text-ivory hover:border-ivory hover:bg-ivory/10"
                    : "border-graphite/15 text-graphite hover:border-oak hover:text-oak",
                )}
                aria-label={item.label}
              >
                {item.icon}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

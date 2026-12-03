import { contacts } from "@/shared/config";
import type { IconName } from "@/shared/ui";

// Phone/WhatsApp intentionally absent: TSIS privacy rule (docs/CONTENT.md).
export const channels = [
  { name: "Telegram", icon: "telegram", value: "@gimglnl", href: contacts.telegram, external: true },
  { name: "GitHub", icon: "github", value: "bzrcerk", href: contacts.github, external: true },
  { name: "Instagram", icon: "instagram", value: "@bzrgimglnl", href: contacts.instagram, external: true },
  { name: "Email", icon: "mail", value: contacts.email, href: `mailto:${contacts.email}`, external: false },
] satisfies { name: string; icon: IconName; value: string; href: string; external: boolean }[];

export type Channel = (typeof channels)[number];

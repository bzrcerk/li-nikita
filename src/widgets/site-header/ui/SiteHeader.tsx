import Link from "next/link";
import { LanguageSwitcher } from "@/features/switch-language";
import { ThemeToggle } from "@/features/toggle-theme";
import { navItems } from "@/shared/config";
import { pagePath, type Dictionary, type Locale } from "@/shared/i18n";
import { Container } from "@/shared/ui";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";

export function SiteHeader({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const links = navItems.map((key) => ({ href: pagePath(lang, key), label: dict.nav[key] }));

  return (
    <header className="sticky top-0 z-10 select-none border-b border-line bg-paper/90 backdrop-blur">
      <Container className="relative flex h-16 items-center justify-between gap-4">
        <Link href={pagePath(lang, "home")} className="text-lg font-bold tracking-tight">
          {dict.meta.siteName}
        </Link>
        <div className="hidden lg:block">
          <NavLinks links={links} label={dict.a11y.mainNav} className="flex gap-2" />
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher current={lang} label={dict.a11y.language} />
          <span aria-hidden="true" className="hidden h-6 w-px bg-line sm:block" />
          <ThemeToggle label={dict.a11y.darkTheme} />
          <MobileNav
            links={links}
            labels={{ nav: dict.a11y.mainNav, open: dict.a11y.openMenu, close: dict.a11y.closeMenu }}
          />
        </div>
      </Container>
    </header>
  );
}

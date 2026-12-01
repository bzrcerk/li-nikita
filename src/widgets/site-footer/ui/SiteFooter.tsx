import { contacts } from "@/shared/config";
import type { Dictionary } from "@/shared/i18n";
import { Container, ExternalLink } from "@/shared/ui";

export function SiteFooter({ dict }: { dict: Dictionary }) {
  const link = "text-muted underline-offset-4 hover:text-ink hover:underline";
  return (
    <footer className="mt-16 border-t border-line py-8 text-sm text-muted">
      <Container className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {dict.meta.siteName}. {dict.footer.built}
        </p>
        <ul className="flex gap-4">
          <li>
            <ExternalLink href={contacts.github} newTabLabel={dict.a11y.newTab} className={link}>
              GitHub
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={contacts.telegram} newTabLabel={dict.a11y.newTab} className={link}>
              Telegram
            </ExternalLink>
          </li>
        </ul>
      </Container>
    </footer>
  );
}

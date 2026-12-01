import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { Disclaimer } from "./Disclaimer";

export function AppFooter({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const links = [
    { href: `/${locale}/glossary/`, label: t.nav.glossary },
    { href: `/${locale}/methodology/`, label: t.nav.methodology },
    { href: `/${locale}/data-sources/`, label: t.nav.sources },
    { href: `/${locale}/about/`, label: t.nav.about },
    { href: `/${locale}/privacy/`, label: t.nav.privacy },
    { href: `/${locale}/contact/`, label: t.nav.contact },
  ];

  return (
    <footer className="mt-10 border-t border-border bg-surface py-6">
      <div className="mx-auto max-w-2xl space-y-4 px-4">
        <Disclaimer locale={locale} />
        <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[48px] items-center text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}

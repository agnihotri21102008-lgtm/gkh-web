import type { ReactNode } from "react";
import { LOCALES, normalizeLocale } from "@/lib/i18n/config";
import { AppFooter } from "@/components/layout/AppFooter";
import { AppHeader } from "@/components/layout/AppHeader";
import { ServiceWorkerRegister } from "@/components/pwa/ServiceWorkerRegister";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);

  return (
    <div lang={locale} className="flex min-h-screen flex-col">
      <ServiceWorkerRegister />
      <AppHeader locale={locale} />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-6">{children}</main>
      <AppFooter locale={locale} />
    </div>
  );
}

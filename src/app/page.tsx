"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RootRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/hi/");
  }, [router]);

  return (
    <main className="mx-auto flex max-w-md flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-primary">गाँव का हिसाब</h1>
      <p className="text-base text-ink-muted">आपकी ग्राम पंचायत के रोज़गार और ख़र्च का सरल हिसाब</p>
      <div className="flex gap-3">
        <Link
          href="/hi/"
          className="inline-flex min-h-[48px] items-center rounded-xl bg-primary px-5 font-semibold text-white"
        >
          हिंदी में खोलें
        </Link>
        <Link
          href="/en/"
          className="inline-flex min-h-[48px] items-center rounded-xl border border-border bg-surface px-5 font-semibold text-ink"
        >
          Open in English
        </Link>
      </div>
    </main>
  );
}

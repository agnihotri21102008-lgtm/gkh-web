import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex max-w-md flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-ink">पेज नहीं मिला (404)</h1>
      <p className="text-base text-ink-muted">
        यह पता मौजूद नहीं है। कृपया होम पेज से अपनी ग्राम पंचायत चुनें।
      </p>
      <Link
        href="/hi/"
        className="inline-flex min-h-[48px] items-center rounded-xl bg-primary px-5 font-semibold text-white"
      >
        होम पेज पर जाएँ
      </Link>
    </main>
  );
}

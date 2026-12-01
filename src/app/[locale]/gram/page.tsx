"use client";

import { Suspense, useEffect, useMemo } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { normalizeLocale, type Locale } from "@/lib/i18n/config";
import { useT } from "@/lib/i18n/useT";
import { usePanchayat } from "@/hooks/usePanchayat";
import { useRecentPanchayats } from "@/hooks/useRecentPanchayats";
import { useReducedData } from "@/hooks/useReducedData";
import { combineMetricAcrossPeriods, latestAsOfDate, selectYear } from "@/lib/data/selectors";
import { isTransitionFy, splitPeriodsByEra } from "@/lib/domain/eras";
import { pickDefaultFy } from "@/lib/domain/fiscalYear";
import { isNearZeroTransition } from "@/lib/domain/metricState";
import { formatLakhCurrency } from "@/lib/format/currency";
import { formatShortDate } from "@/lib/format/date";
import { formatDays, formatIndianNumber, formatPercent } from "@/lib/format/number";
import { buildShareUrl } from "@/lib/share/buildShareUrl";
import { track } from "@/lib/analytics/track";
import { CompareStrip } from "@/components/dashboard/CompareStrip";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { EraBanner } from "@/components/dashboard/EraBanner";
import { FySelector } from "@/components/dashboard/FySelector";
import { KpiGrid } from "@/components/dashboard/KpiGrid";
import { SourceFooter } from "@/components/dashboard/SourceFooter";
import { TrendChart } from "@/components/dashboard/TrendChart";
import { WorksTeaser } from "@/components/dashboard/WorksTeaser";
import { OfflineChip } from "@/components/pwa/OfflineChip";
import { ShareButton } from "@/components/share/ShareButton";
import { ReadAloudButton } from "@/components/tts/ReadAloudButton";
import GramLoading from "./loading";

function GramDashboardInner({ locale }: { locale: Locale }) {
  const t = useT(locale);
  const router = useRouter();
  const searchParams = useSearchParams();
  const lgdCode = searchParams.get("c");
  const requestedFy = searchParams.get("fy");

  const { data, loading, error } = usePanchayat(lgdCode);
  const { record } = useRecentPanchayats();
  const [reducedData, setReducedData] = useReducedData();

  useEffect(() => {
    if (!data) return;
    const { shard, panchayat } = data;
    record({
      lgd: panchayat.lgd,
      nameHi: panchayat.nameHi,
      nameEn: panchayat.nameEn,
      blockNameHi: shard.block.nameHi,
      blockNameEn: shard.block.nameEn,
      districtNameHi: shard.district.nameHi,
      districtNameEn: shard.district.nameEn,
      stateLgd: shard.state.lgd,
    });
    track("panchayat_view", { lgd: panchayat.lgd });
  }, [data, record]);

  const yearsList = useMemo(
    () => (data ? data.panchayat.years.map((y) => y.fy) : []),
    [data],
  );
  const selectedFy = useMemo(
    () => (data ? pickDefaultFy(data.panchayat.years, requestedFy) : "2026-27"),
    [data, requestedFy],
  );
  const activeYear = useMemo(
    () => (data ? selectYear(data.panchayat, selectedFy) : null),
    [data, selectedFy],
  );

  if (!lgdCode) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-6 text-center space-y-4">
        <p className="text-base text-ink-muted">{t.picker.subtitle}</p>
        <Link
          href={`/${locale}/`}
          className="inline-flex min-h-[48px] items-center rounded-xl bg-primary px-5 font-semibold text-white"
        >
          {t.picker.title}
        </Link>
      </div>
    );
  }

  if (loading) return <GramLoading />;

  if (error || !data) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-6 text-center space-y-4">
        <p className="text-base font-semibold text-ink">{t.dashboard.emptyState}</p>
        <p className="text-sm text-ink-muted">{error}</p>
        <Link
          href={`/${locale}/`}
          className="inline-flex min-h-[48px] items-center rounded-xl bg-primary px-5 font-semibold text-white"
        >
          {t.dashboard.backToPicker}
        </Link>
      </div>
    );
  }

  const { shard, panchayat, stats, works } = data;
  const asOf = latestAsOfDate(activeYear);
  const { legacy, vbgramg } = splitPeriodsByEra(activeYear ?? undefined);
  const showTransitionNotice = isTransitionFy(selectedFy) && isNearZeroTransition(vbgramg);

  const primaryName = locale === "hi" ? panchayat.nameHi : panchayat.nameEn;
  const locLine =
    locale === "hi"
      ? `${shard.block.nameHi}, ${shard.district.nameHi}, ${shard.state.nameHi}`
      : `${shard.block.nameEn}, ${shard.district.nameEn}, ${shard.state.nameEn}`;

  const periods = activeYear?.periods ?? [];
  const combinedExp = combineMetricAcrossPeriods(periods, "expenditureLakh", "sum");
  const combinedHh = combineMetricAcrossPeriods(periods, "householdsWorked", "sum");
  const latestDays = (vbgramg ?? legacy)?.metrics.avgDaysPerHousehold;
  const latestOnTime = (vbgramg ?? legacy)?.metrics.paymentsOnTimePct;

  const expText =
    combinedExp.state !== "missing" && combinedExp.v !== null
      ? formatLakhCurrency(combinedExp.v, locale)
      : t.dashboard.missingText;
  const hhText =
    combinedHh.state !== "missing" && combinedHh.v !== null
      ? formatIndianNumber(combinedHh.v, 0)
      : t.dashboard.missingText;
  const daysText =
    latestDays && latestDays.state !== "missing" && latestDays.v !== null
      ? formatDays(latestDays.v, locale)
      : t.dashboard.missingText;
  const onTimeText =
    latestOnTime && latestOnTime.state !== "missing" && latestOnTime.v !== null
      ? formatPercent(latestOnTime.v)
      : t.dashboard.missingText;

  const spokenSummary =
    locale === "hi"
      ? `${primaryName} ग्राम पंचायत, वित्त वर्ष ${selectedFy}। कुल खर्च ${expText}। काम पाने वाले परिवार ${hhText}। औसत काम ${daysText}। समय पर भुगतान ${onTimeText}।`
      : `${primaryName} Gram Panchayat, financial year ${selectedFy}. Total spent ${expText}. Households worked ${hhText}. Average days ${daysText}. On-time payment ${onTimeText}.`;

  const shareUrl = buildShareUrl(locale, panchayat.lgd, selectedFy);

  return (
    <div className="space-y-5">
      <OfflineChip locale={locale} />

      <DashboardHeader
        locale={locale}
        panchayatNameHi={panchayat.nameHi}
        panchayatNameEn={panchayat.nameEn}
        block={shard.block}
        district={shard.district}
        state={shard.state}
        asOf={asOf}
      />

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-[200px] flex-1">
          <FySelector
            locale={locale}
            years={yearsList}
            selectedFy={selectedFy}
            onChange={(nextFy) => {
              track("fy_change", { fy: nextFy });
              router.replace(
                `/${locale}/gram/?c=${encodeURIComponent(panchayat.lgd)}&fy=${encodeURIComponent(nextFy)}`,
              );
            }}
          />
        </div>
        <ReadAloudButton locale={locale} text={spokenSummary} />
      </div>

      {isTransitionFy(selectedFy) && (
        <EraBanner locale={locale} showTransitionNotice={showTransitionNotice} />
      )}

      <label className="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border border-border bg-surface px-3.5 py-2 text-sm font-medium text-ink">
        <input
          type="checkbox"
          checked={reducedData}
          onChange={(e) => setReducedData(e.target.checked)}
          className="h-5 w-5 accent-primary"
        />
        <span>{t.dashboard.dataSaverLabel}</span>
      </label>

      <KpiGrid locale={locale} year={activeYear} />

      <TrendChart locale={locale} years={panchayat.years} reducedData={reducedData} />

      <CompareStrip locale={locale} panchayatLgd={panchayat.lgd} stats={stats} />

      <WorksTeaser locale={locale} works={works} />

      <ShareButton
        locale={locale}
        panchayatLgd={panchayat.lgd}
        cardData={{
          panchayatName: primaryName,
          locationLine: locLine,
          fy: selectedFy,
          asOfDate: asOf ? formatShortDate(asOf, locale) : "—",
          expenditureText: expText,
          householdsText: hhText,
          avgDaysText: daysText,
          onTimeText,
          locale,
          siteUrl: shareUrl,
        }}
      />

      <SourceFooter locale={locale} />
    </div>
  );
}

export default function GramPage() {
  const params = useParams<{ locale?: string }>();
  const locale = normalizeLocale(params?.locale);

  return (
    <Suspense fallback={<GramLoading />}>
      <GramDashboardInner locale={locale} />
    </Suspense>
  );
}

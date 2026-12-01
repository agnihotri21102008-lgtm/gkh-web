# Methodology

- **Units:** Financial figures are normalised to ₹ Lakh (rounded to 2 decimal places); household and personday counts are integers.
- **Scheme Break (1 July 2026):** MGNREGA (100 guaranteed days/household/year) ended on 30 June 2026 and VB-G RAM G (125 days/household/year) took effect on 1 July 2026. FY 2026-27 stores and displays each period separately with an explicit marker and never merges 100-day and 125-day completion series.
- **Data States:**
  - `ok`: reported by official portal within the last 30 days (or closed historical FY).
  - `partial`: incomplete transition/mid-period data.
  - `stale`: latest `asOf` date older than 30 days on an active financial year.
  - `missing`: not published at panchayat level; rendered as "डेटा नहीं मिला" / "Data not available", never `0`.
- **Neutral Comparison (F5):** Block and district averages and neutral ranks are computed only when >= 70% of panchayats in the block have non-missing values for that metric.

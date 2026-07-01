/**
 * Dashboard data constants and configurations
 */

export const MONTHS = [
  { value: "2026-04", label: "აპრილი 2026" },
  { value: "2026-05", label: "მაისი 2026" },
  { value: "2026-06", label: "ივნისი 2026" },
] as const;

export const STATUS_OPTIONS = [
  { value: "all", label: "ყველა ტრანზაქცია" },
  { value: "matched", label: "Matched (შესაბამისი)" },
  { value: "unmatched", label: "Unmatched (შეუსაბამო)" },
  { value: "ignored", label: "Ignored (გამოტოვებული)" },
] as const;

export const STATUS_LABELS = {
  matched: "Matched",
  unmatched: "Unmatched",
  ignored: "Ignored",
} as const;

export const STATUS_BADGES = {
  matched:
    "bg-status-matched-bg text-status-matched-text border-status-matched-border",
  unmatched:
    "bg-status-unmatched-bg text-status-unmatched-text border-status-unmatched-border",
  ignored:
    "bg-status-ignored-bg text-status-ignored-text border-status-ignored-border",
} as const;

export const MATCH_METHOD_LABELS = {
  inn_exact: "იდენტიფიცირებულია ს/კ-ით",
} as const;

export const RECONCILIATION_STATUS = {
  overpaid: {
    class: "text-emerald-400 font-medium",
    label: "ავანსი",
  },
  partial: { class: "text-amber-400 font-medium", label: "ნაწილობრივი" },
  unpaid: { class: "text-red-400 font-medium", label: "გადაუხდელი" },
  exact: { class: "text-slate-300", label: "სრულად გადახდილი" },
} as const;
